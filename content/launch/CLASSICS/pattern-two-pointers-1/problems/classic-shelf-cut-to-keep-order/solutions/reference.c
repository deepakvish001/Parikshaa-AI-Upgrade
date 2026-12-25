#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int shortest_cut(const int* a, int n) {
    int left = 0;
    while (left + 1 < n && a[left] <= a[left + 1]) left++;
    if (left == n - 1) return 0;
    int right = n - 1;
    while (a[right - 1] <= a[right]) right--;
    int best = n - left - 1 < right ? n - left - 1 : right;
    int j = right;
    for (int i = 0; i <= left; i++) {
        while (j < n && a[j] < a[i]) j++;
        if (j - i - 1 < best) best = j - i - 1;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", shortest_cut(a, n));
    free(a);
    return 0;
}
