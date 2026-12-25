#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int l, r; } Hearing;
static int by_start_down(const void* a, const void* b) { return ((const Hearing*)b)->l - ((const Hearing*)a)->l; }
long long total_hearings(int n, int T, const int* l, const int* r) {
    const long long mod = 1000000007LL;
    Hearing* items = (Hearing*)malloc(n * sizeof(Hearing));
    for (int i = 0; i < n; i++) items[i] = (Hearing){l[i], r[i]};
    qsort(items, n, sizeof(Hearing), by_start_down);
    int* keys = (int*)malloc(n * sizeof(int));
    long long* chain = (long long*)malloc(n * sizeof(long long));
    int size = 0, end = 2000000000;
    long long total = 0;
    for (int i = 0; i < n;) {
        int start = items[i].l;
        if (size > 0) total = (total + chain[size - 1] % mod * (-keys[size - 1] - start)) % mod;
        while (i < n && items[i].l == start) {
            if (items[i].r < end) end = items[i].r;
            i++;
        }
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] < -end) lo = mid + 1;
            else hi = mid;
        }
        int after = lo - 1;
        long long value = (long long)T - end + 1 + (after >= 0 ? chain[after] : 0);
        keys[size] = -start;
        chain[size++] = value;
    }
    long long answer = (total + chain[size - 1] % mod * -keys[size - 1]) % mod;
    free(items);
    free(keys);
    free(chain);
    return answer;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", total_hearings(n, T, l, r));
    free(l);
    free(r);
    return 0;
}
