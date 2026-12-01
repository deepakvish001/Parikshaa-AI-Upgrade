#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* At most n(n-1)/2 = 1999000 swaps for n = 2000: an int is enough. */
    int swaps = 0;
    int end = n - 1;
    while (1) {
        int swapped = 0;
        for (int j = 0; j < end; j++) {
            if (a[j] > a[j + 1]) { /* strictly larger: equal neighbours stay */
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
                swaps++;
                swapped = 1;
            }
        }
        if (!swapped) break;
        end--;
    }
    printf("%d\n", swaps);
    free(a);
    return 0;
}
