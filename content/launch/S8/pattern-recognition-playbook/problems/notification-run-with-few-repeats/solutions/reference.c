#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

/* Returns the length of the longest stretch with at most k repeats. */
int longest_calm(int n, const int* apps, int k) {
    int* sorted = (int*)malloc(n * sizeof(int));
    int* code = (int*)malloc(n * sizeof(int));
    int* seen = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) sorted[i] = apps[i];
    qsort(sorted, n, sizeof(int), by_value);
    for (int i = 0; i < n; i++)
        code[i] = (int)((int*)bsearch(&apps[i], sorted, n, sizeof(int), by_value) - sorted);
    int repeats = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        if (seen[code[right]] > 0) repeats++;
        seen[code[right]]++;
        while (repeats > k) {
            seen[code[left]]--;
            if (seen[code[left]] > 0) repeats--;
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    free(sorted);
    free(code);
    free(seen);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* apps = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &apps[i]);
    printf("%d\n", longest_calm(n, apps, k));
    free(apps);
    return 0;
}
