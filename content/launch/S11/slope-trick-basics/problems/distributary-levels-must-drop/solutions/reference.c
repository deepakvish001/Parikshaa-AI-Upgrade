#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A leftist max-heap with one node per reach and a lazy shift. */
static long long key[40005], lazy[40005];
static int left_of[40005], right_of[40005], rank_of[40005];

static void down(int x) {
    if (lazy[x] == 0) return;
    for (int side = 0; side < 2; side++) {
        int c = side ? right_of[x] : left_of[x];
        if (c) {
            key[c] += lazy[x];
            lazy[c] += lazy[x];
        }
    }
    lazy[x] = 0;
}

static int meld(int x, int y) {
    if (!x) return y;
    if (!y) return x;
    if (key[x] < key[y]) {
        int t = x;
        x = y;
        y = t;
    }
    down(x);
    right_of[x] = meld(right_of[x], y);
    if (rank_of[left_of[x]] < rank_of[right_of[x]]) {
        int t = left_of[x];
        left_of[x] = right_of[x];
        right_of[x] = t;
    }
    rank_of[x] = rank_of[right_of[x]] + 1;
    return x;
}

long long branch_cost(int n, const int* a, const int* p, const int* d) {
    int* root = (int*)calloc(n, sizeof(int));
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        int node = i + 1;
        key[node] = a[i];
        rank_of[node] = 1;
        left_of[node] = right_of[node] = 0;
        lazy[node] = 0;
        /* push a, pop the top: the top gives way only when it is above a */
        if (root[i] && key[root[i]] > a[i]) {
            int top = root[i];
            total += key[top] - a[i];
            down(top);
            root[i] = meld(left_of[top], right_of[top]);
            key[top] = a[i];
            left_of[top] = right_of[top] = 0;
            rank_of[top] = 1;
            root[i] = meld(root[i], top);
        }
        root[i] = meld(root[i], node);
        if (root[i]) {
            key[root[i]] += d[i];
            lazy[root[i]] += d[i];
        }
        if (i) root[p[i] - 1] = meld(root[p[i] - 1], root[i]);
    }
    free(root);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    int* p = (int*)calloc(n, sizeof(int));
    int* d = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 1; i < n; i++) scanf("%d %d", &p[i], &d[i]);
    printf("%lld\n", branch_cost(n, a, p, d));
    return 0;
}
