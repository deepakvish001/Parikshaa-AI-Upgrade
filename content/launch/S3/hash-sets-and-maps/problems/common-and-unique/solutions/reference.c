#include <stdio.h>
#include <stdlib.h>

/* C has no hash set in its library: sort both lists, drop repeats, then walk them together. */
static int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static int uniq(int *v, int n) {
    qsort(v, (size_t)n, sizeof(int), cmp);
    int k = 0;
    for (int i = 0; i < n; i++)
        if (k == 0 || v[k - 1] != v[i]) v[k++] = v[i];
    return k;
}

static char in[1 << 21];
static size_t inlen, inpos;

static int next_int(void) {
    while (inpos < inlen && (in[inpos] < '0' || in[inpos] > '9')) inpos++;
    int x = 0;
    while (inpos < inlen && in[inpos] >= '0' && in[inpos] <= '9') x = x * 10 + (in[inpos++] - '0');
    return x;
}

static size_t put_int(char *out, size_t len, int x) {
    char d[12];
    int k = 0;
    do { d[k++] = (char)('0' + x % 10); x /= 10; } while (x);
    while (k) out[len++] = d[--k];
    return len;
}

static size_t put(char *out, size_t len, const int *ids, int k) {
    len = put_int(out, len, k);
    for (int i = 0; i < k; i++) {
        out[len++] = ' ';
        len = put_int(out, len, ids[i]);
    }
    out[len++] = '\n';
    return len;
}

int main(void) {
    inlen = fread(in, 1, sizeof(in), stdin);
    int n = next_int(), m = next_int();
    int *a = malloc(sizeof(int) * (size_t)n), *b = malloc(sizeof(int) * (size_t)m);
    for (int i = 0; i < n; i++) a[i] = next_int();
    for (int i = 0; i < m; i++) b[i] = next_int();
    n = uniq(a, n);
    m = uniq(b, m);
    int *both = malloc(sizeof(int) * (size_t)(n + 1)), *oa = malloc(sizeof(int) * (size_t)(n + 1)), *ob = malloc(sizeof(int) * (size_t)(m + 1));
    int kb = 0, ka = 0, kc = 0, i = 0, j = 0;
    while (i < n || j < m) {
        if (j == m || (i < n && a[i] < b[j])) oa[ka++] = a[i++];
        else if (i == n || b[j] < a[i]) ob[kc++] = b[j++];
        else { both[kb++] = a[i]; i++; j++; }
    }
    char *out = malloc((size_t)(n + m + 3) * 12 + 1);
    size_t len = 0;
    len = put(out, len, both, kb);
    len = put(out, len, oa, ka);
    len = put(out, len, ob, kc);
    fwrite(out, 1, len, stdout);
    return 0;
}
