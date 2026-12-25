#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_ratio(const void* p, const void* q) {
    const long long* x = (const long long*)p;
    const long long* y = (const long long*)q;
    long long left = x[0] * y[1], right = y[0] * x[1];
    return (left > right) - (left < right);
}

/* Returns the smallest finishing minute modulo 1000000007. */
long long last_minute(int n, const int* a, const int* b) {
    long long(*people)[2] = malloc((size_t)n * sizeof *people);
    for (int i = 0; i < n; i++) {
        people[i][0] = a[i];
        people[i][1] = b[i];
    }
    qsort(people, (size_t)n, sizeof *people, by_ratio);
    long long now = 0;
    for (int i = 0; i < n; i++) now = (now * (people[i][1] + 1) + people[i][0]) % 1000000007;
    free(people);
    return now;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc((size_t)n * sizeof(int));
    int* b = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", last_minute(n, a, b));
    free(a);
    free(b);
    return 0;
}
