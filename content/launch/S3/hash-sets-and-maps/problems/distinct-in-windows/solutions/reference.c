#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we give every code a small id first: sort a copy, then binary search.
   Then a plain count array plays the role of the map, and "distinct" is a counter we keep. */
static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

static int cmp_int(const void *pa, const void *pb) {
    int x = *(const int *)pa, y = *(const int *)pb;
    return (x > y) - (x < y);
}

static int id_of(const int *sorted, int m, int v) {
    int lo = 0, hi = m - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (sorted[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    size_t cap = 1 << 20;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + size, 1, cap - size, stdin)) > 0) {
        size += got;
        if (size == cap) {
            cap *= 2;
            buf = realloc(buf, cap);
        }
    }
    int n = next_int(), k = next_int();
    int *a = malloc(sizeof(int) * (size_t)n);
    int *s = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        a[i] = next_int();
        s[i] = a[i];
    }
    qsort(s, (size_t)n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || s[m - 1] != s[i]) s[m++] = s[i];
    for (int i = 0; i < n; i++) a[i] = id_of(s, m, a[i]);
    int *cnt = calloc((size_t)m, sizeof(int));
    int distinct = 0;
    char *out = malloc((size_t)n * 7 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        if (cnt[a[i]]++ == 0) distinct++;
        if (i >= k && --cnt[a[i - k]] == 0) distinct--;
        if (i >= k - 1) len += (size_t)sprintf(out + len, "%d%c", distinct, i == n - 1 ? '\n' : ' ');
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(cnt);
    free(s);
    free(a);
    free(buf);
    return 0;
}
