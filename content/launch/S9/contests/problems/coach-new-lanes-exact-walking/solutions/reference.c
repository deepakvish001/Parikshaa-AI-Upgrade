#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill p[0..n-1] with the new lanes and return 1, or return 0 if impossible. */
int new_lanes(int n, long long s, int* p) {
    if (s % 2 || s > (long long)n * n / 2) return 0;
    for (int i = 0; i < n; i++) p[i] = i + 1;
    long long left = s / 2;
    for (int i = 0; left > 0; i++) {
        long long step = n - 1 - 2 * i;
        if (left < step) step = left;
        int t = p[i]; p[i] = p[i + step]; p[i + step] = t;
        left -= step;
    }
    return 1;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    if (!new_lanes(n, s, p)) printf("-1");
    else for (int i = 0; i < n; i++) printf("%d ", p[i]);
    printf("\n");
    free(p);
    return 0;
}
