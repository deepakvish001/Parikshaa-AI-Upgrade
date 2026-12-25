#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head, *nxt, *to, *up, *pe, *part, *sz;
static char* gone;
static int total;

static void graph(int n, const int* u, const int* v) {
    head = (int*)malloc((n + 1) * sizeof(int));
    nxt = (int*)malloc(2 * n * sizeof(int));
    to = (int*)malloc(2 * n * sizeof(int));
    up = (int*)calloc(n + 1, sizeof(int));
    pe = (int*)calloc(n + 1, sizeof(int));
    part = (int*)calloc(n + 1, sizeof(int));
    sz = (int*)calloc(n + 1, sizeof(int));
    gone = (char*)calloc(n + 1, 1);
    for (int x = 0; x <= n; x++) head[x] = -1;
    for (int e = 0; e < n - 1; e++) {
        to[2 * e] = v[e];
        nxt[2 * e] = head[u[e]];
        head[u[e]] = 2 * e;
        to[2 * e + 1] = u[e];
        nxt[2 * e + 1] = head[v[e]];
        head[v[e]] = 2 * e + 1;
    }
}

static void walk(int root, int parent) {
    up[root] = parent;
    part[0] = root;
    total = 1;
    for (int i = 0; i < total; i++) {
        int x = part[i];
        for (int k = head[x]; k >= 0; k = nxt[k]) {
            int y = to[k];
            if (y != up[x] && !gone[y]) {
                up[y] = x;
                pe[y] = k >> 1;
                part[total++] = y;
            }
        }
    }
}

static int centre_of(int start) {
    walk(start, 0);
    for (int i = 0; i < total; i++) sz[part[i]] = 1;
    for (int i = total - 1; i >= 0; i--) {
        int x = part[i];
        if (2 * sz[x] >= total) return x;
        sz[up[x]] += sz[x];
    }
    return start;
}
static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return x < y ? -1 : x > y;
}

static long long matches(const int* have, int haves, int* want, int wants) {
    qsort(want, wants, sizeof(int), by_value);
    long long found = 0;
    for (int i = 0; i < haves; i++) {
        int lo = 0, hi = wants;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (want[mid] <= have[i]) lo = mid + 1;
            else hi = mid;
        }
        found += lo;
    }
    return found;
}
long long count_pairs(int n, int s, const int* u, const int* v, const int* w) {
    graph(n, u, v);
    long long ans = 0;
    int* sum = (int*)calloc(n + 1, sizeof(int));
    int* inward = (int*)calloc(n + 1, sizeof(int));
    int* outward = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    int* have = (int*)malloc((n + 1) * sizeof(int));
    int* want = (int*)malloc((n + 1) * sizeof(int));
    int* arrive = (int*)malloc((n + 1) * sizeof(int));
    int* need = (int*)malloc((n + 1) * sizeof(int));
    int left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        sum[c] = inward[c] = outward[c] = 0;
        have[0] = s;
        want[0] = 0;
        int haves = 1, wants = 1;
        for (int q = head[c]; q >= 0; q = nxt[q]) {
            int b = to[q];
            if (gone[b]) continue;
            pe[b] = q >> 1;
            walk(b, c);
            int in = 0, out = 0;
            for (int j = 0; j < total; j++) {
                int x = part[j], p = up[x], step = w[pe[x]];
                sum[x] = sum[p] + step;
                inward[x] = step + inward[p] < 0 ? step + inward[p] : 0;
                outward[x] = outward[p] < sum[x] ? outward[p] : sum[x];
                if (s + inward[x] >= 0) arrive[in++] = s + sum[x];
                need[out++] = -outward[x];
            }
            for (int j = 0; j < in; j++) have[haves++] = arrive[j];
            for (int j = 0; j < out; j++) want[wants++] = need[j];
            ans -= matches(arrive, in, need, out);
            todo[left++] = b;
        }
        ans += matches(have, haves, want, wants) - 1;
    }
    return ans;
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* w = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d %d", &u[i], &v[i], &w[i]) != 3) return 0;
    }
    printf("%lld\n", count_pairs(n, s, u, v, w));
    return 0;
}
