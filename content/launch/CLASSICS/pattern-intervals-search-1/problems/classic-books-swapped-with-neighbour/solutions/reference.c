#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* shelf holds the n codes as they stand now. Returns the place from 1, or -1. */
int find_book(int n, const int* shelf, int code) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        int near[3] = {mid, mid - 1, mid + 1};
        for (int i = 0; i < 3; i++) {
            int at = near[i];
            if (at >= low && at <= high && shelf[at] == code) return at + 1;
        }
        if (code < shelf[mid]) high = mid - 2;
        else low = mid + 2;
    }
    return -1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* shelf = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &shelf[i]);
    while (q--) {
        int code;
        scanf("%d", &code);
        printf("%d\n", find_book(n, shelf, code));
    }
    free(shelf);
    return 0;
}
