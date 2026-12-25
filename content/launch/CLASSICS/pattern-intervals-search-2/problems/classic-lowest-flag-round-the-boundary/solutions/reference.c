#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest height of the rotated sorted list. */
int lowest_flag(const int* height, int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (height[mid] > height[hi]) lo = mid + 1;
        else if (height[mid] < height[hi]) hi = mid;
        else hi--;
    }
    return height[lo];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* height = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    printf("%d\n", lowest_flag(height, n));
    free(height);
    return 0;
}
