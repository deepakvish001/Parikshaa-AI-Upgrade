#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int good_stretches(int n, int k, int w, int s, const int* a) {
    int total = 0, wet = 0, good = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        wet += a[i] > 0;
        if (i >= k) {
            total -= a[i - k];
            wet -= a[i - k] > 0;
        }
        if (i >= k - 1 && wet >= w && total <= s) good++;
    }
    return good;
}

int main(void) {
    int n, k, w, s;
    if (scanf("%d %d %d %d", &n, &k, &w, &s) != 4) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", good_stretches(n, k, w, s, a));
    free(a);
    return 0;
}
