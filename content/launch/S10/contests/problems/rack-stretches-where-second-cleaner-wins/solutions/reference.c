#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_ints(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* files[i] and limits[i] describe rack i. Return the number of stretches. */
long long patient_wins(const int* files, const int* limits, int n) {
    int* prefix = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ (files[i] % (limits[i] + 1));
    qsort(prefix, n + 1, sizeof(int), compare_ints);
    long long total = 0, run = 0;
    for (int i = 1; i <= n; i++) {
        run = prefix[i] == prefix[i - 1] ? run + 1 : 0;
        total += run;
    }
    free(prefix);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* files = (int*)malloc(n * sizeof(int));
    int* limits = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &files[i]);
    for (int i = 0; i < n; i++) scanf("%d", &limits[i]);
    printf("%lld\n", patient_wins(files, limits, n));
    free(files);
    free(limits);
    return 0;
}
