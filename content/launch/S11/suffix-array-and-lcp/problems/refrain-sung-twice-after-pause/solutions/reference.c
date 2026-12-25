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

long long count_returning(const char* s, int g) {
    int n = strlen(s);
    int* sa = (int*)calloc(n, sizeof(int));
    int* rk = (int*)calloc(n, sizeof(int));
    int* lcp = (int*)calloc(n + 1, sizeof(int));
    int* deep = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)calloc(n + 1, sizeof(int));
    build(s, n, sa, rk, lcp);
    first[0] = n;
    int top = 0;
    long long total = 0;
    for (int p = 1; p <= n; p++) {
        int depth = lcp[p], low = sa[p - 1], high = sa[p - 1];
        while (deep[top] > depth) {
            if (first[top] < low) low = first[top];
            if (last[top] > high) high = last[top];
            int node = deep[top--];
            int outer = depth > deep[top] ? depth : deep[top];
            int fits = node < high - low - g ? node : high - low - g;
            if (fits > outer) total += fits - outer;
        }
        if (deep[top] == depth) {
            if (low < first[top]) first[top] = low;
            if (high > last[top]) last[top] = high;
        } else {
            deep[++top] = depth; first[top] = low; last[top] = high;
        }
    }
    free(sa); free(rk); free(lcp); free(deep); free(first); free(last);
    return total;
}

int main(void) {
    static char s[100005];
    int g;
    if (scanf("%100000s %d", s, &g) != 2) return 0;
    printf("%lld\n", count_returning(s, g));
    return 0;
}
