#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* x, const void* y) { long long p = *(const long long*)x, q = *(const long long*)y; return p < q ? -1 : p > q; }
int longest_nest(int n, const int* a, const int* b) {
    long long* posters = malloc(n * sizeof(long long));
    int* tail = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        long long s = a[i] < b[i] ? a[i] : b[i], l = a[i] < b[i] ? b[i] : a[i];
        posters[i] = s * 10000000LL + (9999999 - l);
    }
    qsort(posters, n, sizeof(long long), by_key);
    int len = 0;
    for (int i = 0; i < n; i++) {
        int side = 9999999 - (int)(posters[i] % 10000000LL);
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (tail[mid] < side) lo = mid + 1;
            else hi = mid;
        }
        tail[lo] = side;
        if (lo == len) len++;
    }
    free(posters);
    free(tail);
    return len;
}

int main(void) {
    int n;
    static int a[100000], b[100000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", longest_nest(n, a, b));
    return 0;
}
