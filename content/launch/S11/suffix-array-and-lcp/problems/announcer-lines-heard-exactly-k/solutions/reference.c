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

long long count_runs(const char* s, int k) {
    int n = strlen(s);
    if (k > n) return 0;
    int* sa = (int*)calloc(n, sizeof(int));
    int* rk = (int*)calloc(n, sizeof(int));
    int* lcp = (int*)calloc(n + 1, sizeof(int));
    int* window = (int*)calloc(n, sizeof(int));
    build(s, n, sa, rk, lcp);
    int head = 0, tail = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        if (right > 0) {
            while (tail > head && lcp[window[tail - 1]] >= lcp[right]) tail--;
            window[tail++] = right;
        }
        int left = right - k + 1;
        if (left < 0) continue;
        int shared = n - sa[left];
        if (k > 1) {
            while (window[head] <= left) head++;
            shared = lcp[window[head]];
        }
        int outside = lcp[left] > lcp[right + 1] ? lcp[left] : lcp[right + 1];
        if (shared > outside) total += shared - outside;
    }
    free(sa); free(rk); free(lcp); free(window);
    return total;
}

int main(void) {
    static char s[100005];
    int k;
    if (scanf("%100000s %d", s, &k) != 2) return 0;
    printf("%lld\n", count_runs(s, k));
    return 0;
}
