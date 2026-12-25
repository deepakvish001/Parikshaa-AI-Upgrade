#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the line of all 2^k cards into line. */
void card_order(int k, int a, int b, int* line) {
    int total = 1 << k;
    int rule = total + 1;
    while (1) {
        int x = 1, steps = 0;
        do {
            x *= 2;
            if (x >= total) x ^= rule;
            steps++;
        } while (x > 1 && steps < total);
        if (x == 1 && steps == total - 1) break;
        rule += 2;
    }
    line[0] = a;
    int x = a ^ b;
    for (int i = 1; i < total; i++) {
        x *= 2;
        if (x >= total) x ^= rule;
        line[i] = x ^ a;
    }
}

int main(void) {
    int k, a, b;
    if (scanf("%d %d %d", &k, &a, &b) != 3) return 0;
    int total = 1 << k;
    int* line = (int*)calloc(total, sizeof(int));
    card_order(k, a, b, line);
    for (int i = 0; i < total; i++) printf("%d%c", line[i], i + 1 < total ? ' ' : '\n');
    free(line);
    return 0;
}
