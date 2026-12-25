#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* l[k], r[k] are the 1-based ends of audit k. Write its number of local toppers into answer[k]. */
void local_toppers(int n, int q, int d, const int* votes, const int* l, const int* r, int* answer) {
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* high = (int*)calloc(n + 1, sizeof(int));
    int* st = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 1; i <= n; i++) {
        while (top > 0 && votes[st[top - 1] - 1] < votes[i - 1]) top--;
        if (top > 0 && i - st[top - 1] <= d) low[i] = st[top - 1];
        st[top++] = i;
    }
    top = 0;
    for (int i = n; i >= 1; i--) {
        high[i] = n + 1;
        while (top > 0 && votes[st[top - 1] - 1] < votes[i - 1]) top--;
        if (top > 0 && st[top - 1] - i <= d) high[i] = st[top - 1];
        st[top++] = i;
    }
    /* linked lists: event 2i adds booth i, event 2i+1 removes it */
    int* head = (int*)malloc((n + 2) * sizeof(int));
    int* next = (int*)malloc((2 * n + 2) * sizeof(int));
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n + 1; i++) head[i] = -1;
    for (int i = 0; i <= n; i++) first[i] = -1;
    for (int i = 1; i <= n; i++) {
        next[2 * i] = head[low[i] + 1];
        head[low[i] + 1] = 2 * i;
        next[2 * i + 1] = head[i + 1];
        head[i + 1] = 2 * i + 1;
    }
    for (int k = 0; k < q; k++) {
        after[k] = first[l[k]];
        first[l[k]] = k;
    }
    int* tree = (int*)calloc(n + 2, sizeof(int));
    for (int x = 1; x <= n; x++) {
        for (int e = head[x]; e >= 0; e = next[e]) {
            int i = e / 2, sign = e % 2 ? -1 : 1;
            for (int at = i; at <= n; at += at & -at) tree[at] += sign;
            for (int at = high[i]; at <= n; at += at & -at) tree[at] -= sign;
        }
        for (int k = first[x]; k >= 0; k = after[k]) {
            int total = 0;
            for (int at = r[k]; at > 0; at &= at - 1) total += tree[at];
            answer[k] = total;
        }
    }
    free(low);
    free(high);
    free(st);
    free(head);
    free(next);
    free(first);
    free(after);
    free(tree);
}

int main(void) {
    int n, q, d;
    if (scanf("%d %d %d", &n, &q, &d) != 3) return 0;
    int* votes = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &votes[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    local_toppers(n, q, d, votes, l, r, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    free(votes);
    free(l);
    free(r);
    free(answer);
    return 0;
}
