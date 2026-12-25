#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define STATES 60010
#define NODES 1200000
static int go_to[STATES][26], link_of[STATES], len_of[STATES], tree_of[STATES], chain[STATES], first_at[STATES];
static int left_of[NODES], right_of[NODES], held[NODES], used;

/* a set of end positions is a segment tree over 1..n */
static int single(int lo, int hi, int x) {
    int node = ++used;
    held[node] = 1;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (x <= mid) left_of[node] = single(lo, mid, x);
        else right_of[node] = single(mid + 1, hi, x);
    }
    return node;
}

static int merge(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    held[a] += held[b];
    left_of[a] = merge(left_of[a], left_of[b]);
    right_of[a] = merge(right_of[a], right_of[b]);
    return a;
}

/* the smallest position >= x, or 0 */
static int at_least(int node, int lo, int hi, int x) {
    if (!node || hi < x) return 0;
    if (lo == hi) return lo;
    int mid = (lo + hi) / 2;
    int found = at_least(left_of[node], lo, mid, x);
    return found ? found : at_least(right_of[node], mid + 1, hi, x);
}

static int fits(int tree, int n, int length, int k) {
    int at = at_least(tree, 1, n, 1);
    for (int have = 1; have < k; have++) {
        at = at_least(tree, 1, n, at + length);
        if (!at) return 0;
    }
    return 1;
}

long long count_calls(const char* s, int k) {
    int n = strlen(s);
    int count = 1, last = 0;
    link_of[0] = -1;
    for (int i = 0; i < n; i++) {
        int ch = s[i] - 'a';
        int cur = count++;
        len_of[cur] = len_of[last] + 1;
        tree_of[cur] = single(1, n, i + 1);
        int p = last;
        while (p >= 0 && !go_to[p][ch]) {
            go_to[p][ch] = cur;
            p = link_of[p];
        }
        if (p >= 0) {
            int q = go_to[p][ch];
            if (len_of[q] == len_of[p] + 1) link_of[cur] = q;
            else {
                int clone = count++;
                memcpy(go_to[clone], go_to[q], sizeof(go_to[q]));
                link_of[clone] = link_of[q];
                len_of[clone] = len_of[p] + 1;
                while (p >= 0 && go_to[p][ch] == q) {
                    go_to[p][ch] = clone;
                    p = link_of[p];
                }
                link_of[q] = link_of[cur] = clone;
            }
        }
        last = cur;
    }
    for (int v = count - 1; v > 0; v--) {
        chain[v] = first_at[len_of[v]];
        first_at[len_of[v]] = v;
    }
    long long total = 0;
    for (int length = n; length > 0; length--)
        for (int v = first_at[length]; v; v = chain[v]) {
            int tree = tree_of[v];
            int shortest = len_of[link_of[v]] + 1, longest = len_of[v] < n / k ? len_of[v] : n / k;
            if (held[tree] >= k && shortest <= longest && fits(tree, n, shortest, k)) {
                int low = shortest, high = longest;
                while (low < high) {
                    int mid = (low + high + 1) / 2;
                    if (fits(tree, n, mid, k)) low = mid;
                    else high = mid - 1;
                }
                total += low - shortest + 1;
            }
            int up = link_of[v];
            if (up > 0) tree_of[up] = merge(tree_of[up], tree);
        }
    return total;
}

int main(void) {
    int k;
    static char s[30005];
    if (scanf("%d %30001s", &k, s) != 2) return 0;
    printf("%lld\n", count_calls(s, k));
    return 0;
}
