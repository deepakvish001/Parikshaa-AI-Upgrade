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

static int** tables(int* values, int n, int* levels) {
    int** rows = (int**)malloc(20 * sizeof(int*));
    rows[0] = values;
    int b = 1;
    for (; (1 << b) <= n; b++) {
        int half = 1 << (b - 1);
        rows[b] = (int*)malloc(n * sizeof(int));
        for (int i = 0; i + (1 << b) <= n; i++) rows[b][i] = rows[b - 1][i] < rows[b - 1][i + half] ? rows[b - 1][i] : rows[b - 1][i + half];
    }
    *levels = b;
    return rows;
}

typedef struct { long long k; int index; } Asked;

static int by_k(const void* a, const void* b) {
    long long x = ((const Asked*)a)->k, y = ((const Asked*)b)->k;
    return x < y ? -1 : x > y;
}

/* For each i: writes the first place and the length of entry ks[i], or -1 in place[i]. */
void look_up(const char* s, int q, const long long* ks, int* place, int* size) {
    int n = strlen(s), levels = 0;
    int* sa = (int*)calloc(n, sizeof(int));
    int* rk = (int*)calloc(n, sizeof(int));
    int* lcp = (int*)calloc(n, sizeof(int));
    build(s, n, sa, rk, lcp);
    int** low = tables(lcp, n, &levels);
    int** start = tables(sa, n, &levels);
    int* on_head = (int*)malloc((n + 2) * sizeof(int));
    int* off_head = (int*)malloc((n + 2) * sizeof(int));
    int* on_next = (int*)malloc(n * sizeof(int));
    int* off_next = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n + 2; i++) on_head[i] = off_head[i] = -1;
    for (int p = 0; p < n; p++) {
        int a = lcp[p] + 1, b = n - sa[p] + 1;
        on_next[p] = on_head[a]; on_head[a] = p;
        off_next[p] = off_head[b]; off_head[b] = p;
    }
    Asked* order = (Asked*)malloc(q * sizeof(Asked));
    for (int i = 0; i < q; i++) {
        order[i].k = ks[i];
        order[i].index = i;
        place[i] = -1;
        size[i] = 0;
    }
    qsort(order, q, sizeof(Asked), by_k);
    int* tree = (int*)calloc(n + 1, sizeof(int));
    int alive = 0, at = 0;
    long long before = 0;
    for (int length = 1; length <= n; length++) {
        for (int p = on_head[length]; p >= 0; p = on_next[p]) {
            alive++;
            for (int i = p + 1; i <= n; i += i & -i) tree[i]++;
        }
        for (int p = off_head[length]; p >= 0; p = off_next[p]) {
            alive--;
            for (int i = p + 1; i <= n; i += i & -i) tree[i]--;
        }
        while (at < q && order[at].k <= before + alive) {
            int need = (int)(order[at].k - before), p = 0;
            for (int step = 1 << 16; step > 0; step /= 2)
                if (p + step <= n && tree[p + step] < need) {
                    p += step;
                    need -= tree[p];
                }
            int end = p + 1;
            for (int b = levels - 1; b >= 0; b--)
                if (end + (1 << b) <= n && low[b][end] >= length) end += 1 << b;
            int level = 0;
            while ((2 << level) <= end - p) level++;
            int left = start[level][p], right = start[level][end - (1 << level)];
            place[order[at].index] = (left < right ? left : right) + 1;
            size[order[at].index] = length;
            at++;
        }
        before += alive;
    }
    free(on_head); free(off_head); free(on_next); free(off_next); free(order); free(tree);
}

int main(void) {
    static char s[50005];
    int q;
    if (scanf("%50000s %d", s, &q) != 2) return 0;
    long long* ks = (long long*)malloc(q * sizeof(long long));
    int* place = (int*)malloc(q * sizeof(int));
    int* size = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%lld", &ks[i]);
    look_up(s, q, ks, place, size);
    for (int i = 0; i < q; i++) {
        if (place[i] < 0) printf("-1\n");
        else printf("%d %d\n", place[i], size[i]);
    }
    free(ks); free(place); free(size);
    return 0;
}
