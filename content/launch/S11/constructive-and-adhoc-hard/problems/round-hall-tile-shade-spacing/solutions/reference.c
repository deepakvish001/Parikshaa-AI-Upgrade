#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return a malloc'd array with the shades of places 1..n, or NULL if no ring is valid. */
int* shade_ring(int n, int a, int b) {
    if (n > 1 && a > 1 && b > 1 && (long long)a * b >= n) return NULL;
    int* ring = (int*)malloc(n * sizeof(int));
    if (n == 1 || a == 1 || b == 1) {
        for (int i = 0; i < n; i++) ring[i] = i + 1;
        return ring;
    }
    int at = 0;
    for (int rem = b - 1; rem >= 0; rem--) {
        for (int shade = rem + 1; shade <= n; shade += b) ring[at++] = shade;
    }
    return ring;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, a, b;
        if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
        int* ring = shade_ring(n, a, b);
        if (ring == NULL) {
            puts("-1");
            continue;
        }
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", ring[i]);
        putchar('\n');
        free(ring);
    }
    return 0;
}
