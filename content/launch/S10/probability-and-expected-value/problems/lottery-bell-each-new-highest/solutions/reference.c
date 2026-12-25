#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static int down(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a < b) - (a > b);
}

int bell_rings(int n, int* a) {
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (M - M / i) * inv[M % i] % M;
    qsort(a, n, sizeof(int), down);
    long long answer = 0;
    int start = 0;
    for (int end = 0; end < n; end++) {
        if (end + 1 == n || a[end + 1] != a[end]) {
            answer = (answer + (end + 1 - start) * inv[end + 1]) % M;
            start = end + 1;
        }
    }
    free(inv);
    return (int)answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", bell_rings(n, a));
    free(a);
    return 0;
}
