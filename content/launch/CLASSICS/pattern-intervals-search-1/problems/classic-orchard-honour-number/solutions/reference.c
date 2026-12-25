#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* baskets is sorted from small to large. Returns the honour number h. */
int h_index(int n, const int* baskets) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (baskets[mid] >= n - mid) high = mid;
        else low = mid + 1;
    }
    return n - low;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* baskets = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &baskets[i]);
    printf("%d\n", h_index(n, baskets));
    free(baskets);
    return 0;
}
