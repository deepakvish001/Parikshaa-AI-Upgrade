#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long count_cabinets(int n, const int* path, int d) {
    int top = 2 * n + 2;
    long long* fact = (long long*)malloc(top * sizeof(long long));
    long long* inv = (long long*)malloc(top * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % M;
    inv[top - 1] = power(fact[top - 1], M - 2);
    for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    int lo = 0, hi = n + 1;
    long long result = 1;
    for (int j = 0; j < d; j++) {
        int key = path[j];
        if (key <= lo || key >= hi) {
            result = 0;
            break;
        }
        int left = key - lo - 1, right = hi - key - 1;
        long long smaller = fact[2 * left] * inv[left] % M * inv[left + 1] % M;
        long long larger = fact[2 * right] * inv[right] % M * inv[right + 1] % M;
        if (j + 1 == d) {
            result = result * smaller % M * larger % M;
        } else if (path[j + 1] < key) {
            result = result * larger % M;
            hi = key;
        } else {
            result = result * smaller % M;
            lo = key;
        }
    }
    free(fact);
    free(inv);
    return result;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* path = (int*)malloc(d * sizeof(int));
    for (int i = 0; i < d; i++) scanf("%d", &path[i]);
    printf("%lld\n", count_cabinets(n, path, d));
    free(path);
    return 0;
}
