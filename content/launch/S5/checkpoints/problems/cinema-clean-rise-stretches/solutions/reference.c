#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of clean rises. */
long long clean_rises(int n, const int* sold) {
    int* high = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int h = 0, l = 0;
    long long total = 0;
    for (int j = 0; j < n; j++) {
        int x = sold[j];
        while (h > 0 && sold[high[h - 1]] < x) h--;
        int limit = h == 0 ? -1 : high[h - 1];
        high[h++] = j;
        while (l > 0 && sold[low[l - 1]] >= x) l--;
        low[l++] = j;
        int from = 0, to = l - 1;
        while (from < to) {
            int mid = (from + to) / 2;
            if (low[mid] <= limit) from = mid + 1;
            else to = mid;
        }
        total += l - 1 - from;
    }
    free(high);
    free(low);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* sold = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &sold[i]);
    printf("%lld\n", clean_rises(n, sold));
    free(sold);
    return 0;
}
