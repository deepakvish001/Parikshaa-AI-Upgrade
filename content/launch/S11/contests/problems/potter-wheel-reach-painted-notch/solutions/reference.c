#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the anticlockwise turn numbers into chosen. Returns how many, or -1 if impossible. */
int turn_wheel(int n, long long m, long long t, int* chosen) {
    long long total = (long long)n * (n + 1) / 2;
    long long need = ((total - t) % m + m) % m;
    if (need % 2 == 1) {
        if (m % 2 == 0) return -1;
        need += m;
    }
    long long k = need / 2;
    if (k > total) return -1;
    int size = 0;
    for (int step = n; step >= 1; step--) {
        if (step <= k) {
            chosen[size++] = step;
            k -= step;
        }
    }
    return size;
}

int main(void) {
    int n;
    long long m, t;
    if (scanf("%d %lld %lld", &n, &m, &t) != 3) return 0;
    int* chosen = (int*)malloc((n + 1) * sizeof(int));
    int size = turn_wheel(n, m, t, chosen);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf(i ? " %d" : "%d", chosen[i]);
    if (size > 0) printf("\n");
    free(chosen);
    return 0;
}
