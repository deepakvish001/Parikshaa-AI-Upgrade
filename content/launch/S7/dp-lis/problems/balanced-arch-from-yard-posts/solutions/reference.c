#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of posts and writes the position of the top post. */
int best_arch(int n, const int* h, int* top) {
    static int right[100005], left[100005], ends[100005];
    for (int side = 0; side < 2; side++) {
        int size = 0;
        for (int step = 0; step < n; step++) {
            int i = side == 0 ? n - 1 - step : step;
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] < h[i]) lo = mid + 1;
                else hi = mid;
            }
            ends[lo] = h[i];
            if (lo == size) size++;
            if (side == 0) right[i] = lo + 1;
            else left[i] = lo + 1;
        }
    }
    int best = 0;
    for (int i = 0; i < n; i++) {
        int size = 2 * (left[i] < right[i] ? left[i] : right[i]) - 1;
        if (size > best) {
            best = size;
            *top = i + 1;
        }
    }
    return best;
}

int main(void) {
    int n;
    static int h[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    int top;
    int best = best_arch(n, h, &top);
    printf("%d %d\n", best, top);
    return 0;
}
