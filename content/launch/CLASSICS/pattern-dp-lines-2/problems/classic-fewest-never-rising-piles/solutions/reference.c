#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int min_piles(int n, const int* h) {
    int* tops = (int*)malloc(n * sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (tops[mid] < h[i]) lo = mid + 1;
            else hi = mid;
        }
        tops[lo] = h[i];
        if (lo == size) size++;
    }
    free(tops);
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", min_piles(n, h));
    free(h);
    return 0;
}
