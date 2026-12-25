#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* For each level writes the first and the last dry pole (from 1), or 0 and 0. */
void dry_poles(int n, const int* heights, int q, const int* levels, int* first, int* last) {
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (heights[mid] < heights[mid + 1]) low = mid + 1;
        else high = mid;
    }
    int peak = low;
    for (int i = 0; i < q; i++) {
        int w = levels[i];
        first[i] = last[i] = 0;
        if (heights[peak] <= w) continue;
        low = 0;
        high = peak;
        while (low < high) {
            int mid = (low + high) / 2;
            if (heights[mid] > w) high = mid;
            else low = mid + 1;
        }
        first[i] = low + 1;
        low = peak;
        high = n - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (heights[mid] > w) low = mid;
            else high = mid - 1;
        }
        last[i] = low + 1;
    }
}

int main(void) {
    static int heights[80005], levels[80005], first[80005], last[80005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &heights[i]);
    for (int i = 0; i < q; i++) scanf("%d", &levels[i]);
    dry_poles(n, heights, q, levels, first, last);
    for (int i = 0; i < q; i++) printf("%d %d\n", first[i], last[i]);
    return 0;
}
