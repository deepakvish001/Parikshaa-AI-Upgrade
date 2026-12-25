#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest total number of minutes. */
long long least_minutes(int n, const int* t, const int* l, const int* r) {
    long long total = 0;
    int forward = 1, backward = 1, gap = 2000000000;
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        int first = l[j], second = r[i];
        total += t[i] + (first < second ? first : second);
        if (first >= second) forward = 0;
        if (second >= first) backward = 0;
        if (abs(first - second) < gap) gap = abs(first - second);
    }
    if (forward || backward) total += gap;
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &l[i], &r[i]);
    printf("%lld\n", least_minutes(n, t, l, r));
    return 0;
}
