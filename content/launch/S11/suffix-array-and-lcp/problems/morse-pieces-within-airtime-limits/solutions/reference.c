#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void build(const char* s, int n, int* sa, int* rk, int* lcp) {
    int m = 256, size = n > 256 ? n : 256;
    int* tmp = (int*)malloc(n * sizeof(int));
    int* c = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) c[rk[i] = (unsigned char)s[i]]++;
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

long long count_pieces(const char* s, int lo, int hi) {
    int n = strlen(s);
    int* air = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n, sizeof(int));
    int* last = (int*)calloc(n, sizeof(int));
    int* sa = (int*)calloc(n, sizeof(int));
    int* rk = (int*)calloc(n, sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) air[i + 1] = air[i] + (s[i] == '-' ? 3 : 1);
    for (int i = 0, a = 0, b = 0; i < n; i++) {
        if (a < i) a = i;
        while (a < n && air[a] - air[i] < lo) a++;
        first[i] = air[a] - air[i] < lo ? n + 1 : a - i;
        if (b < i) b = i;
        while (b < n && air[b + 1] - air[i] <= hi) b++;
        last[i] = b - i;
    }
    build(s, n, sa, rk, lcp);
    long long total = 0;
    for (int p = 0; p < n; p++) {
        int start = sa[p];
        int low = first[start] - 1 > lcp[p] ? first[start] - 1 : lcp[p];
        if (last[start] > low) total += last[start] - low;
    }
    free(air); free(first); free(last); free(sa); free(rk); free(lcp);
    return total;
}

int main(void) {
    static char s[100005];
    int lo, hi;
    if (scanf("%100000s %d %d", s, &lo, &hi) != 3) return 0;
    printf("%lld\n", count_pieces(s, lo, hi));
    return 0;
}
