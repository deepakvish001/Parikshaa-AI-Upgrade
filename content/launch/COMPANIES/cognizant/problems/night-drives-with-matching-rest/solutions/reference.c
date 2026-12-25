#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest total pay under the run and rest rule. */
long long best_pay(int n, const int* a) {
    long long* top_one = (long long*)calloc(n + 4, sizeof(long long));
    long long* top_two = (long long*)calloc(n + 4, sizeof(long long));
    for (int i = 0; i < n; i++) {
        long long one = a[i] + (top_one[i + 2] > top_two[i + 1] ? top_one[i + 2] : top_two[i + 1]);
        long long two = 0;
        if (i >= 1) two = (long long)a[i] + a[i - 1] + (top_one[i + 1] > top_two[i] ? top_one[i + 1] : top_two[i]);
        top_one[i + 4] = one > top_one[i + 3] ? one : top_one[i + 3];
        top_two[i + 4] = two > top_two[i + 3] ? two : top_two[i + 3];
    }
    long long best = top_one[n + 3] > top_two[n + 3] ? top_one[n + 3] : top_two[n + 3];
    free(top_one);
    free(top_two);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_pay(n, a));
    free(a);
    return 0;
}
