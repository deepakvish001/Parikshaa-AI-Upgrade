#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *marks = malloc(sizeof(int) * (size_t)n);
    int *left = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    left[0] = 1;
    for (int i = 1; i < n; i++) left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;
    /* walk back with right[i] in 1 variable; each child gets the larger need (64-bit total) */
    long long total = left[n - 1];
    int right = 1;
    for (int i = n - 2; i >= 0; i--) {
        right = (marks[i] > marks[i + 1]) ? right + 1 : 1;
        total += (left[i] > right) ? left[i] : right;
    }
    printf("%lld\n", total);
    free(marks);
    free(left);
    return 0;
}
