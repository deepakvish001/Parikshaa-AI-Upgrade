#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest total number of clinks. */
long long total_clinks(int n, const int* h, const int* b) {
    int* height = (int*)malloc(n * sizeof(int));
    int* bangles = (int*)malloc(n * sizeof(int));
    int* nh = (int*)malloc(n * sizeof(int));
    int* nb = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) height[i] = h[i], bangles[i] = b[i];
    long long total = 0;
    for (int width = 1; width < n; width *= 2) {
        for (int low = 0; low < n; low += 2 * width) {
            int mid = low + width < n ? low + width : n;
            int high = low + 2 * width < n ? low + 2 * width : n;
            long long waiting = 0;
            for (int i = low; i < mid; i++) waiting += bangles[i];
            int i = low, j = mid, at = low;
            while (at < high) {
                if (j >= high || (i < mid && height[i] <= height[j])) {
                    waiting -= bangles[i];
                    nh[at] = height[i];
                    nb[at++] = bangles[i++];
                } else {
                    total += bangles[j] * waiting;
                    nh[at] = height[j];
                    nb[at++] = bangles[j++];
                }
            }
        }
        for (int i = 0; i < n; i++) height[i] = nh[i], bangles[i] = nb[i];
    }
    free(height);
    free(bangles);
    free(nh);
    free(nb);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", total_clinks(n, h, b));
    free(h);
    free(b);
    return 0;
}
