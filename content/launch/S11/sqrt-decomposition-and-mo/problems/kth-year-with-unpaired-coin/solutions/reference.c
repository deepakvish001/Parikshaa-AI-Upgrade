#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define S 316

static unsigned char odd[100001];
static int in_block[100000 / S + 1];

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static void flip(int y) {
    odd[y] ^= 1;
    in_block[y / S] += odd[y] ? 1 : -1;
}

/* Question j is trays l[j] .. r[j] (from 1) and the number k[j]. Writes its answer into out[j]. */
void unpaired_years(int n, const int* year, int q, const int* l, const int* r, const int* k, int* out) {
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
        while (left > a) flip(year[--left]);
        while (right < b) flip(year[++right]);
        while (left < a) flip(year[left++]);
        while (right > b) flip(year[right--]);
        int need = k[i], found = -1;
        for (int block = 0; block < 100000 / S + 1; block++) {
            if (in_block[block] >= need) {
                int y = block * S - 1;
                while (need) need -= odd[++y];
                found = y;
                break;
            }
            need -= in_block[block];
        }
        out[i] = found;
    }
    free(keys);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* year = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &year[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &l[i], &r[i], &k[i]);
    unpaired_years(n, year, q, l, r, k, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
