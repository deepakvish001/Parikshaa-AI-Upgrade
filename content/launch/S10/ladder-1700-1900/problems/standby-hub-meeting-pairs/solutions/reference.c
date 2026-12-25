#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long meeting_pairs(int n, const int* a, const int* b) {
    static int mu[10001], seen[10001], start[10003], at[10003];
    mu[1] = 1;
    for (int g = 1; g <= 10000; g++)
        for (int d = 2 * g; d <= 10000; d += g) mu[d] -= mu[g];
    for (int i = 0; i < n; i++) start[a[i] + 1]++;
    for (int v = 1; v <= 10001; v++) start[v] += start[v - 1];
    for (int v = 0; v <= 10001; v++) at[v] = start[v];
    int* sorted = (int*)malloc(n * sizeof(int));
    int* group = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) sorted[at[a[i]]++] = b[i];
    long long total = 0;
    for (int d = 1; d <= 10000; d++) {
        int size = 0;
        for (int m = d; m <= 10000; m += d)
            for (int i = start[m]; i < start[m + 1]; i++) group[size++] = sorted[i];
        if (size < 2) continue;
        for (int h = 1; h * h <= d; h++) {
            if (d % h != 0) continue;
            for (int side = 0; side < (h * h == d ? 1 : 2); side++) {
                int g = side == 0 ? h : d / h;
                int sign = mu[d / g];
                if (sign == 0) continue;
                long long pairs = 0;
                for (int i = 0; i < size; i++) pairs += seen[group[i] % g]++;
                for (int i = 0; i < size; i++) seen[group[i] % g] = 0;
                total += sign * pairs;
            }
        }
    }
    free(sorted);
    free(group);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", meeting_pairs(n, a, b));
    free(a);
    free(b);
    return 0;
}
