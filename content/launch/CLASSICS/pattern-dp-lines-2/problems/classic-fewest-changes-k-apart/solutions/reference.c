#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_changes(int k, int n, const int* a) {
    int* ends = (int*)malloc(n * sizeof(int));
    int changes = 0;
    for (int route = 0; route < k; route++) {
        int size = 0, length = 0;
        for (int i = route; i < n; i += k) {
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] <= a[i]) lo = mid + 1;
                else hi = mid;
            }
            ends[lo] = a[i];
            if (lo == size) size++;
            length++;
        }
        changes += length - size;
    }
    free(ends);
    return changes;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", fewest_changes(k, n, a));
    free(a);
    return 0;
}
