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

long long* echo_scores(const char* s) {
    int n = strlen(s);
    int* sa = (int*)calloc(n, sizeof(int));
    int* rk = (int*)calloc(n, sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    int* values = (int*)calloc(n, sizeof(int));
    int* counts = (int*)calloc(n, sizeof(int));
    long long* score = (long long*)calloc(n, sizeof(long long));
    build(s, n, sa, rk, lcp);
    for (int round = 0; round < 2; round++) {
        int top = 0;
        long long total = 0;
        for (int step = 1; step < n; step++) {
            int p = round == 0 ? step : n - 1 - step;
            int value = round == 0 ? lcp[p] : lcp[p + 1], many = 1;
            while (top > 0 && values[top - 1] >= value) {
                top--;
                total -= (long long)values[top] * counts[top];
                many += counts[top];
            }
            values[top] = value;
            counts[top++] = many;
            total += (long long)value * many;
            score[sa[p]] += total;
        }
    }
    free(sa); free(rk); free(lcp); free(values); free(counts);
    return score;
}

int main(void) {
    static char s[70005];
    if (scanf("%70000s", s) != 1) return 0;
    long long* score = echo_scores(s);
    int n = strlen(s);
    for (int i = 0; i < n; i++) printf("%lld ", score[i]);
    printf("\n");
    free(score);
    return 0;
}
