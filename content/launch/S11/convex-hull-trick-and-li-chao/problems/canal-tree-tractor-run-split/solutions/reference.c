#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int left, right; long long m, b, lazy; } Node;
static Node* t;
static long long* xs;
static int used;

static void add(int node, long long value) {
    if (!node) return;
    t[node].b += value;
    t[node].lazy += value;
}

static void push(int node) {
    if (!t[node].lazy) return;
    add(t[node].left, t[node].lazy);
    add(t[node].right, t[node].lazy);
    t[node].lazy = 0;
}

static int insert(int node, int lo, int hi, long long m, long long b) {
    if (!node) {
        used++;
        t[used].m = m;
        t[used].b = b;
        return used;
    }
    push(node);
    int mid = (lo + hi) / 2;
    if (m * xs[mid] + b < t[node].m * xs[mid] + t[node].b) {
        long long s = m; m = t[node].m; t[node].m = s;
        s = b; b = t[node].b; t[node].b = s;
    }
    if (lo < hi) {
        if (m * xs[lo] + b < t[node].m * xs[lo] + t[node].b) t[node].left = insert(t[node].left, lo, mid, m, b);
        else if (m * xs[hi] + b < t[node].m * xs[hi] + t[node].b) t[node].right = insert(t[node].right, mid + 1, hi, m, b);
    }
    return node;
}

static int merge(int a, int c, int lo, int hi) {
    if (!a || !c) return a ? a : c;
    push(a);
    push(c);
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        t[a].left = merge(t[a].left, t[c].left, lo, mid);
        t[a].right = merge(t[a].right, t[c].right, mid + 1, hi);
    }
    return insert(a, lo, hi, t[c].m, t[c].b);
}

static int by_value(const void* a, const void* b) {
    long long u = *(const long long*)a, v = *(const long long*)b;
    return (u > v) - (u < v);
}

long long desilt_cost(int n, const int* parent, const long long* w, const long long* s, const long long* g) {
    xs = malloc(n * sizeof *xs);
    for (int i = 0; i < n; i++) xs[i] = w[i + 1];
    qsort(xs, n, sizeof *xs, by_value);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || xs[i] != xs[size - 1]) xs[size++] = xs[i];
    t = calloc(25 * n + 5, sizeof *t);
    used = 0;
    long long* below = calloc(n + 1, sizeof *below);
    long long* dp = calloc(n + 1, sizeof *dp);
    int* root = calloc(n + 1, sizeof *root);
    int* head = calloc(n + 1, sizeof *head);
    int* after = calloc(n + 1, sizeof *after);
    for (int i = n; i >= 2; i--) {
        after[i] = head[parent[i]];
        head[parent[i]] = i;
    }
    for (int v = n; v >= 1; v--) {
        int tree = 0;
        for (int c = head[v]; c; c = after[c]) {
            add(root[c], below[v] - dp[c]);
            tree = merge(tree, root[c], 0, size - 1);
        }
        tree = insert(tree, 0, size - 1, s[v], g[v] + below[v]);
        root[v] = tree;
        long long x = w[v], best = 1000000000000000000LL;
        int node = tree, lo = 0, hi = size - 1;
        while (node) {
            push(node);
            long long value = t[node].m * x + t[node].b;
            if (value < best) best = value;
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (x <= xs[mid]) {
                node = t[node].left;
                hi = mid;
            } else {
                node = t[node].right;
                lo = mid + 1;
            }
        }
        dp[v] = best;
        if (v > 1) below[parent[v]] += dp[v];
    }
    long long answer = dp[1];
    free(xs); free(t); free(below); free(dp); free(root); free(head); free(after);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = calloc(n + 1, sizeof *parent);
    long long* w = calloc(n + 1, sizeof *w);
    long long* s = calloc(n + 1, sizeof *s);
    long long* g = calloc(n + 1, sizeof *g);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &s[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &g[i]);
    printf("%lld\n", desilt_cost(n, parent, w, s, g));
    return 0;
}
