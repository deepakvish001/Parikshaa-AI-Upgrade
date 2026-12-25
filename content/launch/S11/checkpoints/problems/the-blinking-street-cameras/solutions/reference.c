#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the gap of camera i. Returns the count and writes the first second. */
int flash_seconds(int n, int T, int k, const int* a, int* first_second) {
    int* same = (int*)calloc(T + 1, sizeof(int));
    int* flashes = (int*)calloc(T + 1, sizeof(int));
    for (int i = 0; i < n; i++)
        if (a[i] <= T) same[a[i]]++;
    for (int d = 1; d <= T; d++) {
        if (same[d] == 0) continue;
        for (int t = d; t <= T; t += d) flashes[t] += same[d];
    }
    int total = 0, first = 0;
    for (int t = 1; t <= T; t++) {
        if (flashes[t] == k) {
            total++;
            if (first == 0) first = t;
        }
    }
    free(same);
    free(flashes);
    *first_second = first;
    return total;
}

int main(void) {
    int n, T, k;
    if (scanf("%d %d %d", &n, &T, &k) != 3) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int first;
    int total = flash_seconds(n, T, k, a, &first);
    printf("%d %d\n", total, first);
    free(a);
    return 0;
}
