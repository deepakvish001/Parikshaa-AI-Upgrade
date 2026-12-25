#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int top[1 << 18], low[1 << 18], worst[1 << 18], A[60005], B[60005];
static int larger(int x, int y) { return x > y ? x : y; }
static int smaller(int x, int y) { return x < y ? x : y; }

/* a[i] is the note of customer i. Return the number of good shifts. */
long long good_shifts(int n, const int* a) {
    int size = 1;
    while (size < n) size *= 2;
    const int FAR = 1000000000;
    for (int p = 0; p < 2 * size; p++) {
        top[p] = -FAR;
        low[p] = worst[p] = FAR;
    }
    for (int i = 0; i < n; i++) {
        A[i + 1] = A[i] + (a[i] == 50 ? 1 : -1);
        B[i + 1] = B[i] + (a[i] == 200 ? 1 : a[i] == 100 ? -1 : 0);
        top[size + i] = B[i + 1];
        low[size + i] = A[i + 1];
        worst[size + i] = A[i + 1] - 2 * B[i + 1];
    }
    for (int p = size - 1; p > 0; p--) {
        top[p] = larger(top[2 * p], top[2 * p + 1]);
        low[p] = smaller(low[2 * p], low[2 * p + 1]);
        worst[p] = smaller(smaller(worst[2 * p], worst[2 * p + 1]), low[2 * p + 1] - 2 * top[2 * p]);
    }
    long long good = 0;
    for (int l = 0; l < n; l++) {
        int need = A[l] - 2 * B[l], high = B[l], p = size + l, end = n;
        while (1) {
            while (!(p & 1)) p >>= 1;
            if (worst[p] >= need && low[p] - 2 * high >= need) {
                high = larger(high, top[p]);
                p++;
                if (!(p & (p - 1))) break;
                continue;
            }
            while (p < size) {
                p *= 2;
                if (worst[p] >= need && low[p] - 2 * high >= need) {
                    high = larger(high, top[p]);
                    p++;
                }
            }
            end = smaller(n, p - size);
            break;
        }
        good += end - l;
    }
    return good;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", good_shifts(n, a));
    free(a);
    return 0;
}
