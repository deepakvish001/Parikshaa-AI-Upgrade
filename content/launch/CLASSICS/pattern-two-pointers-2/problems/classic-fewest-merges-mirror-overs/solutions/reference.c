#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest merges of neighbours that make the n runs a palindrome. */
int fewest_merges(const int* runs, int n) {
    int i = 0, j = n - 1;
    long long left = runs[i], right = runs[j];
    int merges = 0;
    while (i < j) {
        if (left == right) {
            i++;
            j--;
            left = runs[i];
            right = runs[j];
        } else if (left < right) {
            left += runs[++i];
            merges++;
        } else {
            right += runs[--j];
            merges++;
        }
    }
    return merges;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* runs = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &runs[i]);
    printf("%d\n", fewest_merges(runs, n));
    free(runs);
    return 0;
}
