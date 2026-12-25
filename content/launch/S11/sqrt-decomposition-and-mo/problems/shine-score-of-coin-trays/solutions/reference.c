#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int have[100001], at_least[30005];

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static void take_in(int y) {
    at_least[++have[y]]++;
}

static void throw_out(int y) {
    at_least[have[y]--]--;
}

/* Section k is trays l[k] .. r[k], counted from 1. Writes its score into out[k]. */
void shine_scores(int n, const int* year, int q, const int* l, const int* r, int* out) {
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
    int left = 0, right = -1, h = 0;
    for (int k = 0; k < q; k++) {
        int i = (int)(keys[k] % q);
        int a = l[i] - 1, b = r[i] - 1;
        while (left > a) take_in(year[--left]);
        while (right < b) take_in(year[++right]);
        while (left < a) throw_out(year[left++]);
        while (right > b) throw_out(year[right--]);
        while (at_least[h + 1] >= h + 1) h++;
        while (h > 0 && at_least[h] < h) h--;
        out[i] = h;
    }
    free(keys);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* year = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &year[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    shine_scores(n, year, q, l, r, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
