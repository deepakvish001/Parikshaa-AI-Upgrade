#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 1 if some i < j < k has count[i] < count[j] < count[k], else 0. */
int rising_triple(const int* count, int n) {
    int low = 1000000000, mid = 1000000000;
    for (int i = 0; i < n; i++) {
        int x = count[i];
        if (x > mid) return 1;
        if (x <= low)
            low = x;
        else
            mid = x;
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    puts(rising_triple(a, n) ? "YES" : "NO");
    free(a);
    return 0;
}
