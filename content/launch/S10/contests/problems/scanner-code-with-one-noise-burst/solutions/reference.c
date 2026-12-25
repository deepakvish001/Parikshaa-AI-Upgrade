#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* z_match(const char* p, int m, const char* t, int n) {
    int len = m + 1 + n, left = 0, right = 0;
    char* s = (char*)malloc(len + 1);
    int* z = (int*)calloc(len, sizeof(int));
    memcpy(s, p, m);
    s[m] = '#';
    memcpy(s + m + 1, t, n);
    for (int i = 1; i < len; i++) {
        int k = 0;
        if (i < right) k = z[i - left] < right - i ? z[i - left] : right - i;
        while (i + k < len && s[k] == s[i + k]) k++;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
        z[i] = k;
    }
    free(s);
    return z;
}

long long count_noisy(const char* t, const char* p, int G) {
    int n = (int)strlen(t), m = (int)strlen(p);
    char* rt = (char*)malloc(n + 1);
    char* rp = (char*)malloc(m + 1);
    for (int i = 0; i < n; i++) rt[i] = t[n - 1 - i];
    for (int i = 0; i < m; i++) rp[i] = p[m - 1 - i];
    int* head = z_match(p, m, t, n);
    int* back = z_match(rp, m, rt, n);
    int* tail = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) tail[n - i] = back[m + 1 + i] < m - 1 ? back[m + 1 + i] : m - 1;
    int* start = head + m + 1;
    for (int i = 0; i < n; i++)
        if (start[i] > m - 1) start[i] = m - 1;
    int* tree = (int*)calloc(m + 1, sizeof(int));
    long long total = 0;
    int inside = 0;
    for (int end = m + 1; end <= n; end++) {
        int fresh = start[end - m - 1];
        if (fresh) {
            for (int i = fresh; i < m; i += i & -i) tree[i]++;
            inside++;
        }
        long long old = (long long)end - m - G - 1;
        if (old >= 0 && start[old]) {
            for (int i = start[old]; i < m; i += i & -i) tree[i]--;
            inside--;
        }
        if (tail[end]) {
            int below = 0;
            for (int i = m - tail[end] - 1; i > 0; i &= i - 1) below += tree[i];
            total += inside - below;
        }
    }
    free(rt);
    free(rp);
    free(head);
    free(back);
    free(tail);
    free(tree);
    return total;
}

int main(void) {
    char* t = (char*)malloc(200005);
    char* p = (char*)malloc(200005);
    int G;
    if (scanf("%200000s %200000s %d", t, p, &G) != 3) return 0;
    printf("%lld\n", count_noisy(t, p, G));
    free(t);
    free(p);
    return 0;
}
