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

typedef struct {
    int* rk;
    int* table[18];
} Matcher;

static void prepare(Matcher* m, const char* s, int n) {
    int* t = (int*)malloc(n * sizeof(int));
    int* sa = (int*)malloc(n * sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    m->rk = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) t[i] = s[i];
    build(n, t, sa, m->rk, lcp);
    m->table[0] = lcp;
    for (int level = 1, half = 1; 2 * half <= n; level++, half *= 2) {
        int* last = m->table[level - 1];
        m->table[level] = (int*)malloc(n * sizeof(int));
        for (int i = 0; i + 2 * half <= n; i++) m->table[level][i] = last[i] < last[i + half] ? last[i] : last[i + half];
    }
    free(t);
    free(sa);
}

static int ask(const Matcher* m, int i, int j) {
    int a = m->rk[i], b = m->rk[j];
    if (a > b) {
        int keep = a;
        a = b;
        b = keep;
    }
    int k = 31 - __builtin_clz(b - a);
    int x = m->table[k][a + 1], y = m->table[k][b - (1 << k) + 1];
    return x < y ? x : y;
}

long long count_thrice(int g, const char* s) {
    int n = (int)strlen(s);
    char* reversed = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) reversed[i] = s[n - 1 - i];
    reversed[n] = 0;
    Matcher ahead, behind;
    prepare(&ahead, s, n);
    prepare(&behind, reversed, n);
    long long total = 0;
    for (int size = 1; 3LL * size + 2LL * g <= n; size++) {
        int d = size + g;
        for (int c = 0; c < n - 2 * d; c += size) {
            int a = c + d, b = c + 2 * d;
            if (s[c] != s[a] || s[c] != s[b]) continue;
            int x = ask(&ahead, c, a), y = ask(&ahead, a, b);
            int forward = x < y ? x : y;
            x = ask(&behind, n - 1 - c, n - 1 - a);
            y = ask(&behind, n - 1 - a, n - 1 - b);
            int back = x < y ? x : y;
            int low = c - size > c - back ? c - size + 1 : c - back + 1;
            int high = forward < size ? c + forward - size : c;
            if (high >= low) total += high - low + 1;
        }
    }
    free(reversed);
    return total;
}

int main(void) {
    static char s[80005];
    int g;
    if (scanf("%d %80000s", &g, s) != 2) return 0;
    printf("%lld\n", count_thrice(g, s));
    return 0;
}
