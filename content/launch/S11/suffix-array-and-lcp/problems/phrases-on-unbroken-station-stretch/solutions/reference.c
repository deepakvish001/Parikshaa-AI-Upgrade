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

static int seen[1 << 18];

static int smaller(int a, int b) {
    return a < b ? a : b;
}

long long count_phrases(int m, char** logs) {
    int n = 0;
    for (int i = 0; i < m; i++) n += (int)strlen(logs[i]) + 1;
    int* text = (int*)malloc(n * sizeof(int));
    int* owner = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(n * sizeof(int));
    int at = 0;
    for (int i = 0; i < m; i++) {
        int len = (int)strlen(logs[i]);
        for (int j = 0; j <= len; j++, at++) {
            text[at] = j < len ? logs[i][j] : '{';
            owner[at] = i;
            left[at] = len - j;
        }
    }
    int* sa = (int*)malloc(n * sizeof(int));
    int* rk = (int*)malloc(n * sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    build(n, text, sa, rk, lcp);
    int letters = n - m, size = 1;
    while (size < m) size *= 2;
    for (int i = 0; i < 2 * size; i++) seen[i] = -1;
    long long total = 0;
    int (*st)[4] = malloc((letters + 2) * sizeof(*st));
    int top = 0;
    st[0][0] = 0;
    st[0][1] = 0;
    st[0][2] = m;
    st[0][3] = -1;
    for (int p = 1; p <= letters; p++) {
        int last = owner[sa[p - 1]];
        seen[last + size] = p - 1;
        for (int node = (last + size) / 2; node; node /= 2) seen[node] = smaller(seen[2 * node], seen[2 * node + 1]);
        int common = 0;
        if (p < letters) common = smaller(lcp[p], smaller(left[sa[p - 1]], left[sa[p]]));
        int start = p - 1, lo = last, hi = last;
        while (st[top][0] > common) {
            int depth = st[top][0];
            start = st[top][1];
            lo = smaller(lo, st[top][2]);
            if (st[top][3] > hi) hi = st[top][3];
            top--;
            if (hi > lo) {
                int best = letters;
                for (int l = lo + size, r = hi + size + 1; l < r; l /= 2, r /= 2) {
                    if (l & 1) best = smaller(best, seen[l++]);
                    if (r & 1) best = smaller(best, seen[--r]);
                }
                if (best >= start) total += depth - (common > st[top][0] ? common : st[top][0]);
            }
        }
        if (st[top][0] < common) {
            top++;
            st[top][0] = common;
            st[top][1] = start;
            st[top][2] = lo;
            st[top][3] = hi;
        } else {
            st[top][2] = smaller(st[top][2], lo);
            if (hi > st[top][3]) st[top][3] = hi;
        }
    }
    free(text);
    free(owner);
    free(left);
    free(sa);
    free(rk);
    free(lcp);
    free(st);
    return total;
}

int main(void) {
    static char buf[200005];
    int m;
    if (scanf("%d", &m) != 1) return 0;
    char** logs = (char**)malloc(m * sizeof(char*));
    for (int i = 0; i < m; i++) {
        scanf("%s", buf);
        logs[i] = (char*)malloc(strlen(buf) + 1);
        strcpy(logs[i], buf);
    }
    printf("%lld\n", count_phrases(m, logs));
    return 0;
}
