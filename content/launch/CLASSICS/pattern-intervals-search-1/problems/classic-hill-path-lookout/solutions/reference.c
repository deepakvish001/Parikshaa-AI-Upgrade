#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* height[i] is the height of stone i + 1. Returns the number (from 1) of any lookout stone. */
int peak_stone(int n, const int* height) {
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (height[mid] < height[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* height = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    printf("%d\n", peak_stone(n, height));
    free(height);
    return 0;
}
