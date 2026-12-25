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

static void by_first_letter(const char* s, int n, long long* found) {
    int* t = (int*)malloc(n * sizeof(int));
    int* sa = (int*)malloc(n * sizeof(int));
    int* rk = (int*)malloc(n * sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) t[i] = s[i];
    build(n, t, sa, rk, lcp);
    for (int c = 0; c < 26; c++) found[c] = 0;
    for (int p = 0; p < n; p++) {
        int i = sa[p];
        found[s[i] - 'a'] += n - i - lcp[p];
    }
    free(t);
    free(sa);
    free(rk);
    free(lcp);
}

long long count_telegrams(const char* a, const char* b) {
    int n = (int)strlen(a), m = (int)strlen(b);
    char* reversed = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) reversed[i] = a[n - 1 - i];
    reversed[n] = 0;
    long long start[26], end[26], other[26], blocks = 0, total = 0;
    by_first_letter(a, n, start);
    by_first_letter(reversed, n, end);
    by_first_letter(b, m, other);
    for (int c = 0; c < 26; c++) blocks += start[c];
    for (int c = 0; c < 26; c++) {
        if (!other[c]) continue;
        long long extends = end[c] ? end[c] - 1 : 0;
        total += (blocks - extends) * other[c] + extends;
    }
    free(reversed);
    return total;
}

int main(void) {
    static char a[50005], b[50005];
    if (scanf("%50000s %50000s", a, b) != 2) return 0;
    printf("%lld\n", count_telegrams(a, b));
    return 0;
}
