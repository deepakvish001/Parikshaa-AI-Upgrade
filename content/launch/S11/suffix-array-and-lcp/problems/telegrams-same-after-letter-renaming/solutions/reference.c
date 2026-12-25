#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void build(int n, const int* s, int* sa, int* rk, int* lcp) {
    int m = 256;
    for (int i = 0; i < n; i++) if (s[i] >= m) m = s[i] + 1;
    int size = n > m ? n : m;
    int* tmp = (int*)malloc(n * sizeof(int));
    int* c = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) c[rk[i] = s[i]]++;
    for (int i = 1; i < m; i++) c[i] += c[i - 1];
    for (int i = n - 1; i >= 0; i--) sa[--c[rk[i]]] = i;
    for (int k = 1;; k *= 2) {
        int p = 0;
        for (int i = n - k > 0 ? n - k : 0; i < n; i++) tmp[p++] = i;
        for (int i = 0; i < n; i++) if (sa[i] >= k) tmp[p++] = sa[i] - k;
        memset(c, 0, size * sizeof(int));
        for (int i = 0; i < n; i++) c[rk[i]]++;
        for (int i = 1; i < m; i++) c[i] += c[i - 1];
        for (int i = n - 1; i >= 0; i--) sa[--c[rk[tmp[i]]]] = tmp[i];
        memcpy(tmp, rk, n * sizeof(int));
        rk[sa[0]] = 0;
        p = 0;
        for (int i = 1; i < n; i++) {
            int a = sa[i - 1], b = sa[i];
            if (tmp[a] != tmp[b] || (a + k < n ? tmp[a + k] : -1) != (b + k < n ? tmp[b + k] : -1)) p++;
            rk[b] = p;
        }
        m = p + 1;
        if (m == n) break;
    }
    for (int i = 0, h = 0; i < n; i++) {
        if (rk[i] == 0) { h = 0; lcp[0] = 0; continue; }
        int j = sa[rk[i] - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rk[i]] = h;
        if (h) h--;
    }
    free(tmp);
    free(c);
}

static int n;
static int *back, *rk, *table[16];
static int first[20005][10], many[20005];

static int raw(int i, int j) {
    int a = rk[i], b = rk[j];
    if (a > b) {
        int keep = a;
        a = b;
        b = keep;
    }
    int level = 31 - __builtin_clz(b - a);
    int x = table[level][a + 1], y = table[level][b - (1 << level) + 1];
    return x < y ? x : y;
}

static int same(int i, int j) {
    int size = n - (i > j ? i : j), k = 0, x = 0, y = 0;
    while (x < many[i] || y < many[j]) {
        int a = x < many[i] ? first[i][x] : n;
        int b = y < many[j] ? first[j][y] : n;
        int t = a < b ? a : b;
        if (a == t) x++;
        if (b == t) y++;
        if (t >= size) break;
        if (k < t) {
            int got = raw(i + k, j + k);
            if (got < t - k) return k + got < size ? k + got : size;
        }
        if ((a == t ? 0 : back[i + t]) != (b == t ? 0 : back[j + t])) return t;
        k = t + 1;
    }
    if (k < size) k += raw(i + k, j + k);
    return k < size ? k : size;
}

static int code(int i, int t) {
    for (int x = 0; x < many[i]; x++)
        if (first[i][x] == t) return 0;
    return back[i + t];
}

static int order(const void* left, const void* right) {
    int i = *(const int*)left, j = *(const int*)right;
    if (i == j) return 0;
    int k = same(i, j);
    if (k == n - (i > j ? i : j)) return j - i;
    return code(i, k) - code(j, k);
}

long long count_shapes(const char* s) {
    n = (int)strlen(s);
    back = (int*)calloc(n, sizeof(int));
    int last[128], seen[128];
    for (int c = 0; c < 128; c++) last[c] = seen[c] = -1;
    for (int i = 0; i < n; i++) {
        if (last[(int)s[i]] >= 0) back[i] = i - last[(int)s[i]];
        last[(int)s[i]] = i;
    }
    int* sa = (int*)malloc(n * sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    rk = (int*)malloc(n * sizeof(int));
    build(n, back, sa, rk, lcp);
    table[0] = lcp;
    for (int level = 1, half = 1; 2 * half <= n; level++, half *= 2) {
        table[level] = (int*)malloc(n * sizeof(int));
        for (int i = 0; i + 2 * half <= n; i++) {
            int x = table[level - 1][i], y = table[level - 1][i + half];
            table[level][i] = x < y ? x : y;
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        seen[(int)s[i]] = i;
        many[i] = 0;
        for (int c = 'a'; c <= 'j'; c++) {
            if (seen[c] < 0) continue;
            int place = seen[c] - i, at = many[i]++;
            for (; at > 0 && first[i][at - 1] > place; at--) first[i][at] = first[i][at - 1];
            first[i][at] = place;
        }
    }
    int* starts = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) starts[i] = i;
    qsort(starts, n, sizeof(int), order);
    long long total = 0;
    for (int p = 0; p < n; p++) {
        int shared = p ? same(starts[p - 1], starts[p]) : 0;
        total += n - starts[p] - shared;
    }
    free(sa);
    free(starts);
    return total;
}

int main(void) {
    static char s[20005];
    if (scanf("%20000s", s) != 1) return 0;
    printf("%lld\n", count_shapes(s));
    return 0;
}
