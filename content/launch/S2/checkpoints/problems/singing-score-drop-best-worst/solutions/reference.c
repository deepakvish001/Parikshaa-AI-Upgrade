#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fair_score(const int* a, int n) {
    int total = 0, low = a[0], high = a[0];
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] < low) low = a[i];
        if (a[i] > high) high = a[i];
    }
    return total - low - high;
}

int main(void) {
    int n;
    static int a[105];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", fair_score(a, n));
    return 0;
}
