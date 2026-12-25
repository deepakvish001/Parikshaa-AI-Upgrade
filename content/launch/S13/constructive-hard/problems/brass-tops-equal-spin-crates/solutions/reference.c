#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the crates into out: crate c takes the places 2k * c .. 2k * c + 2k - 1. */
void equal_crates(int k, int a, int d, int* out) {
    int* used = (int*)calloc(k, sizeof(int));
    int weight = a;
    for (int half = 0; half < 2; half++) {
        for (int i = 0; i < k; i++) {
            for (int j = 0; j < k; j++) {
                int place = half == 0 ? j : k - 1 - j;
                int crate = (i + place) % k;
                out[2 * k * crate + used[crate]++] = weight;
                weight += d;
            }
        }
    }
    free(used);
}

int main(void) {
    int k, a, d;
    if (scanf("%d %d %d", &k, &a, &d) != 3) return 0;
    int* out = (int*)calloc(2 * k * k, sizeof(int));
    equal_crates(k, a, d, out);
    for (int i = 0; i < 2 * k * k; i++) printf("%d%c", out[i], (i + 1) % (2 * k) ? ' ' : '\n');
    free(out);
    return 0;
}
