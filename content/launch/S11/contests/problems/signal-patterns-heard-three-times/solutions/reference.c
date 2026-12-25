#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* node_[100005];
static int len_[100005];

static int cmp_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int longest_fit(int n, int left, int right) {
    int nodes[64], count = 0;
    for (int a = left + n, b = right + n; a < b; a >>= 1, b >>= 1) {
        if (a & 1) nodes[count++] = a++;
        if (b & 1) nodes[count++] = --b;
    }
    int first = n, last = 0;
    for (int t = 0; t < count; t++) {
        int v = nodes[t];
        if (node_[v][0] < first) first = node_[v][0];
        if (node_[v][len_[v] - 1] > last) last = node_[v][len_[v] - 1];
    }
    int middle = (first + last) / 2, best = 0;
    for (int t = 0; t < count; t++) {
        int v = nodes[t], lo = 0, hi = len_[v];
        while (lo < hi) {
            int m = (lo + hi) / 2;
            if (node_[v][m] <= middle) lo = m + 1;
            else hi = m;
        }
        if (lo > 0 && node_[v][lo - 1] - first > best) best = node_[v][lo - 1] - first;
        if (lo < len_[v] && last - node_[v][lo] > best) best = last - node_[v][lo];
    }
    return best;
}

long long clean_patterns(const char* s) {
    int n = strlen(s);
    int* rk = malloc(n * sizeof(int));
    int* sa = malloc(n * sizeof(int));
    int* fresh = malloc(n * sizeof(int));
    int* lcp = calloc(n + 1, sizeof(int));
    long long* key = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) rk[i] = s[i];
    long long base = (n > 128 ? n : 128) + 1;
    for (int k = 1;; k *= 2) {
        for (int i = 0; i < n; i++) key[i] = (rk[i] * base + (i + k < n ? rk[i + k] + 1 : 0)) * n + i;
        qsort(key, n, sizeof(long long), cmp_key);
        for (int i = 0; i < n; i++) sa[i] = key[i] % n;
        fresh[sa[0]] = 0;
        for (int i = 1; i < n; i++) fresh[sa[i]] = fresh[sa[i - 1]] + (key[i] / n != key[i - 1] / n);
        memcpy(rk, fresh, n * sizeof(int));
        if (rk[sa[n - 1]] == n - 1) break;
    }
    for (int i = 0, same = 0; i < n; i++) {
        if (rk[i] == 0) { same = 0; continue; }
        int j = sa[rk[i] - 1];
        while (i + same < n && j + same < n && s[i + same] == s[j + same]) same++;
        lcp[rk[i]] = same;
        if (same) same--;
    }
    for (int i = 0; i < n; i++) {
        node_[n + i] = malloc(sizeof(int));
        node_[n + i][0] = sa[i];
        len_[n + i] = 1;
    }
    for (int i = n - 1; i > 0; i--) {
        int a = 2 * i, b = a + 1;
        len_[i] = len_[a] + len_[b];
        node_[i] = malloc(len_[i] * sizeof(int));
        for (int x = 0, y = 0, z = 0; z < len_[i]; z++)
            node_[i][z] = y >= len_[b] || (x < len_[a] && node_[a][x] < node_[b][y]) ? node_[a][x++] : node_[b][y++];
    }
    long long total = 0;
    int* depths = calloc(n + 1, sizeof(int));
    int* lefts = calloc(n + 1, sizeof(int));
    int top = 0;
    for (int i = 1; i <= n; i++) {
        int left = i - 1;
        while (depths[top] > lcp[i]) {
            int depth = depths[top];
            left = lefts[top];
            top--;
            int parent = lcp[i] > depths[top] ? lcp[i] : depths[top];
            int fit = i - left >= 3 ? longest_fit(n, left, i) : 0;
            int reach = depth < fit ? depth : fit;
            if (reach > parent) total += reach - parent;
        }
        if (depths[top] < lcp[i]) {
            top++;
            depths[top] = lcp[i];
            lefts[top] = left;
        }
    }
    return total;
}

int main(void) {
    static char s[50005];
    if (scanf("%50004s", s) != 1) return 0;
    printf("%lld\n", clean_patterns(s));
    return 0;
}
