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
    int depth, full, branches, had;
} Node;

static long long words, total_length;

static void close_node(Node node) {
    long long here = (long long)node.branches * __builtin_popcount(node.full) - node.had;
    words += here;
    total_length += here * (node.depth + 2);
}

static void attach(Node* node, int mask, int deep) {
    node->full |= mask;
    if (deep > node->depth) {
        node->branches++;
        node->had += __builtin_popcount(mask);
    }
}

long long tell_tale_words(const char* s, long long* length) {
    int n = (int)strlen(s);
    int* t = (int*)malloc(n * sizeof(int));
    int* sa = (int*)malloc(n * sizeof(int));
    int* rk = (int*)malloc(n * sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) t[i] = s[i] - 'a';
    build(n, t, sa, rk, lcp);
    Node* st = (Node*)calloc(n + 1, sizeof(Node));
    int top = 0;
    words = 0;
    total_length = 0;
    for (int p = 1; p <= n; p++) {
        int i = sa[p - 1];
        int mask = i ? 1 << t[i - 1] : 0, deep = n - i;
        int common = p < n ? lcp[p] : 0;
        while (st[top].depth > common) {
            Node node = st[top--];
            attach(&node, mask, deep);
            close_node(node);
            deep = node.depth;
            mask = node.full;
        }
        if (st[top].depth < common) {
            Node fresh = {common, 0, 0, 0};
            st[++top] = fresh;
        }
        attach(&st[top], mask, deep);
    }
    for (int i = 0; i < n; i++) st[0].full |= 1 << t[i];
    close_node(st[0]);
    free(t);
    free(sa);
    free(rk);
    free(lcp);
    free(st);
    *length = total_length;
    return words;
}

int main(void) {
    static char s[70005];
    if (scanf("%70000s", s) != 1) return 0;
    long long length;
    long long count = tell_tale_words(s, &length);
    printf("%lld %lld\n", count, length);
    return 0;
}
