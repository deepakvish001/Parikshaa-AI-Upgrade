#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 1000000

static int lc[MAXN], rc[MAXN], first_end[MAXN], last_end[MAXN], widest[MAXN], used = 1;
static int edges[100005][26], suffix_link[100005], len_of[100005], tree_of[100005], head_of[50005], next_state[100005], prefix_of[50005];

static int single(int lo, int hi, int pos) {
    int id = used++;
    first_end[id] = pos;
    last_end[id] = pos;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) lc[id] = single(lo, mid, pos);
        else rc[id] = single(mid + 1, hi, pos);
    }
    return id;
}

static int unite(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (!lc[a] && !rc[a]) return a;
    int l = unite(lc[a], lc[b]);
    int r = unite(rc[a], rc[b]);
    lc[a] = l;
    rc[a] = r;
    if (l && r) {
        first_end[a] = first_end[l];
        last_end[a] = last_end[r];
        int g = widest[l] > widest[r] ? widest[l] : widest[r];
        int across = first_end[r] - last_end[l];
        widest[a] = g > across ? g : across;
    } else {
        int c = l ? l : r;
        first_end[a] = first_end[c];
        last_end[a] = last_end[c];
        widest[a] = widest[c];
    }
    return a;
}

/* Returns the number of different words that are inside every stretch of k letters. */
long long count_words(int n, int k, const char* s) {
    int states = 1, last = 0;
    suffix_link[0] = -1;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        int cur = states++;
        len_of[cur] = len_of[last] + 1;
        int p = last;
        for (; p >= 0 && !edges[p][c]; p = suffix_link[p]) edges[p][c] = cur;
        if (p >= 0) {
            int q = edges[p][c];
            if (len_of[q] == len_of[p] + 1) {
                suffix_link[cur] = q;
            } else {
                int clone = states++;
                memcpy(edges[clone], edges[q], sizeof(edges[q]));
                len_of[clone] = len_of[p] + 1;
                suffix_link[clone] = suffix_link[q];
                for (; p >= 0 && edges[p][c] == q; p = suffix_link[p]) edges[p][c] = clone;
                suffix_link[q] = clone;
                suffix_link[cur] = clone;
            }
        }
        last = cur;
        prefix_of[i] = cur;
    }
    for (int pos = 1; pos <= n; pos++) tree_of[prefix_of[pos - 1]] = single(1, n, pos);
    for (int v = 1; v < states; v++) {
        next_state[v] = head_of[len_of[v]];
        head_of[len_of[v]] = v;
    }
    long long total = 0;
    for (int size = n; size > 0; size--) {
        for (int v = head_of[size]; v; v = next_state[v]) {
            int x = tree_of[v];
            int shortest = len_of[suffix_link[v]] + 1;
            int longest = size;
            if (k - widest[x] + 1 < longest) longest = k - widest[x] + 1;
            if (last_end[x] - n + k < longest) longest = last_end[x] - n + k;
            if (first_end[x] <= k && longest >= shortest) total += longest - shortest + 1;
            int up = suffix_link[v];
            tree_of[up] = unite(tree_of[up], x);
        }
    }
    return total;
}

int main(void) {
    int n, k;
    static char s[50005];
    if (scanf("%d %d %50000s", &n, &k, s) != 3) return 0;
    printf("%lld\n", count_words(n, k, s));
    return 0;
}
