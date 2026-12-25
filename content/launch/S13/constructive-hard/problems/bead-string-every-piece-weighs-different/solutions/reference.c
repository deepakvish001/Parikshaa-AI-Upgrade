#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int is_prime(int p) {
    for (int d = 2; d * d <= p; d++)
        if (p % d == 0) return 0;
    return 1;
}

/* Write the n weights to beads[0..n-1]. */
void string_beads(int n, int b, int* beads) {
    int p = n + 1 > 3 ? n + 1 : 3;
    while (!is_prime(p)) p++;
    int before = 0;
    for (int k = 1; k <= n; k++) {
        int square = k * k % p;
        beads[k - 1] = b + p - 1 + square - before;
        before = square;
    }
}

int main(void) {
    int n, b;
    if (scanf("%d %d", &n, &b) != 2) return 0;
    int* beads = (int*)calloc(n, sizeof(int));
    string_beads(n, b, beads);
    for (int i = 0; i < n; i++) printf("%d%c", beads[i], i == n - 1 ? '\n' : ' ');
    free(beads);
    return 0;
}
