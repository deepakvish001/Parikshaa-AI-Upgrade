#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grain[i] is the sack of house i. Returns the smallest possible heaviest sack. */
int smallest_limit(int n, int k, const int* grain) {
    int low = grain[0], high = grain[0];
    for (int i = 0; i < n; i++) {
        if (grain[i] < low) low = grain[i];
        if (grain[i] > high) high = grain[i];
    }
    while (low < high) {
        int mid = (low + high) / 2;
        int taken = 0;
        for (int i = 0; i < n; i++) {
            if (grain[i] <= mid) { taken++; i++; }
        }
        if (taken >= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* grain = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &grain[i]);
    printf("%d\n", smallest_limit(n, k, grain));
    free(grain);
    return 0;
}
