#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define W 1563

static int have[100001];
static unsigned long long seen[W];

static void add(int y) {
    if (have[y]++ == 0) seen[y >> 6] |= 1ULL << (y & 63);
}

static void drop(int y) {
    if (--have[y] == 0) seen[y >> 6] &= ~(1ULL << (y & 63));
}

static unsigned long long shifted(int i, int by) {
    int at = i + (by >> 6), bit = by & 63;
    if (at >= W) return 0;
    unsigned long long word = seen[at] >> bit;
    if (bit != 0 && at + 1 < W) word |= seen[at + 1] << (64 - bit);
    return word;
}

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* Question j is trays l[j] .. r[j] (from 1) and the gap d[j]. Writes its answer into out[j]. */
void trio_counts(int n, const int* year, int q, const int* l, const int* r, const int* d, int* out) {
    int root = 1;
    while ((root + 1) * (root + 1) <= q) root++;
    int width = n / (root + 1) + 1;
    long long* keys = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) {
        int block = (l[i] - 1) / width;
        int end = r[i] - 1;
        if (block % 2) end = n - 1 - end;
        keys[i] = ((long long)block * n + end) * q + i;
    }
    qsort(keys, q, sizeof(long long), by_key);
    int left = 0, right = -1;
    for (int j = 0; j < q; j++) {
        int i = (int)(keys[j] % q);
        int a = l[i] - 1, b = r[i] - 1;
        while (left > a) add(year[--left]);
        while (right < b) add(year[++right]);
        while (left < a) drop(year[left++]);
        while (right > b) drop(year[right--]);
        int found = 0;
        for (int w = 0; w < W; w++) {
            if (seen[w] != 0) found += __builtin_popcountll(seen[w] & shifted(w, d[i]) & shifted(w, 2 * d[i]));
        }
        out[i] = found;
    }
    free(keys);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int year[40000], l[30000], r[30000], d[30000], out[30000];
    for (int i = 0; i < n; i++) scanf("%d", &year[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &l[i], &r[i], &d[i]);
    trio_counts(n, year, q, l, r, d, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
