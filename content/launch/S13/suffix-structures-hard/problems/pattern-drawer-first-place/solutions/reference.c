#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length. */
typedef struct {
    int states;
    int (*nxt)[26];
    int *len, *link, *ends, *order;
} Sam;

static Sam build_sam(const char* s, int n) {
    Sam a;
    int last = 0;
    a.states = 1;
    a.nxt = calloc(2 * n + 2, sizeof(*a.nxt));
    a.len = calloc(2 * n + 2, sizeof(int));
    a.link = calloc(2 * n + 2, sizeof(int));
    a.order = calloc(2 * n + 2, sizeof(int));
    a.ends = calloc(n + 1, sizeof(int));
    a.link[0] = -1;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = a.states++, p = last;
        a.len[cur] = i + 1;
        while (p >= 0 && !a.nxt[p][c]) {
            a.nxt[p][c] = cur;
            p = a.link[p];
        }
        if (p >= 0) {
            int q = a.nxt[p][c];
            if (a.len[q] == a.len[p] + 1) {
                a.link[cur] = q;
            } else {
                int clone = a.states++;
                a.len[clone] = a.len[p] + 1;
                a.link[clone] = a.link[q];
                memcpy(a.nxt[clone], a.nxt[q], sizeof(a.nxt[q]));
                while (p >= 0 && a.nxt[p][c] == q) {
                    a.nxt[p][c] = clone;
                    p = a.link[p];
                }
                a.link[q] = a.link[cur] = clone;
            }
        }
        a.ends[i] = cur;
        last = cur;
    }
    int* start = calloc(n + 2, sizeof(int));
    for (int v = 0; v < a.states; v++) start[a.len[v] + 1]++;
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int v = 0; v < a.states; v++) a.order[start[a.len[v]]++] = v;
    free(start);
    return a;
}

static void free_sam(Sam* a) {
    free(a->nxt);
    free(a->len);
    free(a->link);
    free(a->ends);
    free(a->order);
}

static void add(int* tree, int m, int at, int delta) {
    for (; at <= m; at += at & -at) tree[at] += delta;
}

static int* filled(int n, int value) {
    int* a = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) a[i] = value;
    return a;
}

/* Write the first place of each requested card, or -1, into answer. */
void find_cards(int n, const char* s, int q, const int* lengths, const int* ks, int* answer) {
    char* r = malloc(n + 1);
    for (int i = 0; i < n; i++) r[i] = s[n - 1 - i];
    Sam a = build_sam(r, n);
    int m = a.states;
    int *first = filled(m, n), *after = filled(m, -1), *head = filled(m, -1), *sib = filled(m, -1);
    int *place = filled(m, 0), *pre = filled(m, 0), *stack = filled(m, 0), *tree = filled(m, 0);
    int *asked = filled(n, -1), *next = filled(q, -1);
    int bucket[26];
    for (int j = 0; j < n; j++) first[a.ends[j]] = n - 1 - j;
    for (int i = m - 1; i > 0; i--) {
        int v = a.order[i], up = a.link[v];
        if (first[v] < first[up]) first[up] = first[v];
    }
    for (int c = 0; c < 26; c++) bucket[c] = -1;
    for (int v = 1; v < m; v++) {
        int c = s[first[v] + a.len[a.link[v]]] - 'a';
        after[v] = bucket[c];
        bucket[c] = v;
    }
    /* children, the largest letter first */
    for (int c = 0; c < 26; c++) {
        for (int v = bucket[c]; v != -1; v = after[v]) {
            sib[v] = head[a.link[v]];
            head[a.link[v]] = v;
        }
    }
    int seen = 0, height = 1;
    while (height > 0) {
        int v = stack[--height];
        place[v] = seen;
        pre[seen++] = v;
        for (int c = head[v]; c != -1; c = sib[c]) stack[height++] = c;
    }
    for (int i = 0; i < q; i++) {
        answer[i] = -1;
        next[i] = asked[lengths[i]];
        asked[lengths[i]] = i;
    }
    int top = 1, cards = 0, done = 0;
    while (top * 2 <= m) top *= 2;
    for (int size = 1; size <= n; size++) {
        while (done < m && a.len[a.order[done]] == size - 1) {
            int v = a.order[done++];
            if (v) {
                add(tree, m, place[v] + 1, -1);
                cards--;
            }
            for (int c = head[v]; c != -1; c = sib[c]) {
                add(tree, m, place[c] + 1, 1);
                cards++;
            }
        }
        for (int i = asked[size]; i != -1; i = next[i]) {
            int k = ks[i], at = 0;
            if (k > cards) continue;
            for (int step = top; step; step >>= 1) {
                if (at + step <= m && tree[at + step] < k) {
                    at += step;
                    k -= tree[at];
                }
            }
            answer[i] = first[pre[at]] + 1;
        }
    }
    free_sam(&a);
    free(r), free(first), free(after), free(head), free(sib), free(place);
    free(pre), free(stack), free(tree), free(asked), free(next);
}

int main(void) {
    static char s[100005];
    static int lengths[50005], ks[50005], answer[50005];
    int n, q;
    if (scanf("%d %d %100004s", &n, &q, s) != 3) return 0;
    for (int i = 0; i < q; i++) scanf("%d %d", &lengths[i], &ks[i]);
    find_cards(n, s, q, lengths, ks, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
