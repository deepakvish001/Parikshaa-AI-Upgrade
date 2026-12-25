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

int fewest_pieces(const char* tape, const char* tune) {
    int n = strlen(tape), m = strlen(tune);
    int total = 2 * n + 2 + m, begin = 2 * n + 2;
    char* whole = (char*)calloc(total + 1, 1);
    for (int i = 0; i < n; i++) {
        whole[i] = tape[i];
        whole[n + 1 + i] = tape[n - 1 - i];
    }
    whole[n] = '#';
    whole[2 * n + 1] = '$';
    memcpy(whole + begin, tune, m);
    int* sa = (int*)calloc(total, sizeof(int));
    int* rk = (int*)calloc(total, sizeof(int));
    int* lcp = (int*)calloc(total, sizeof(int));
    int* match = (int*)calloc(m, sizeof(int));
    build(whole, total, sa, rk, lcp);
    for (int p = 0, common = 0; p < total; p++) {
        if (lcp[p] < common) common = lcp[p];
        if (sa[p] < begin) common = total;
        else if (common > match[sa[p] - begin]) match[sa[p] - begin] = common;
    }
    for (int p = total - 1, common = 0; p >= 0; p--) {
        if (sa[p] < begin) common = total;
        else if (common > match[sa[p] - begin]) match[sa[p] - begin] = common;
        if (lcp[p] < common) common = lcp[p];
    }
    int pieces = 0, at = 0;
    while (at < m && match[at] > 0) {
        at += match[at];
        pieces++;
    }
    int answer = at < m ? -1 : pieces;
    free(whole); free(sa); free(rk); free(lcp); free(match);
    return answer;
}

int main(void) {
    static char tape[50005], tune[50005];
    if (scanf("%50000s %50000s", tape, tune) != 2) return 0;
    printf("%d\n", fewest_pieces(tape, tune));
    return 0;
}
