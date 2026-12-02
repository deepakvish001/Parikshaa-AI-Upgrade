#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    /* the sum of a + b is at most 5 * 10^5, plus at most 3 bytes per case for "-1\n" */
    char *out = malloc(500000 + 3 * (size_t)t + 16);
    size_t len = 0;
    for (int c = 0; c < t; c++) {
        int a, b, x;
        scanf("%d %d %d", &a, &b, &x);
        int lo = a < b ? a : b;
        if (x > 2 * lo) {
            out[len++] = '-';
            out[len++] = '1';
            out[len++] = '\n';
            continue;
        }
        char big = '0', small = '1';
        int p = a, q = b;
        if (a < b) { big = '1'; small = '0'; p = b; q = a; }
        int runs = x + 1, nbig = (runs + 1) / 2, nsmall = runs / 2;
        for (int j = 0; j < runs; j++) {
            char ch = (j % 2 == 0) ? big : small;
            int length = 1;
            if (j == 0) length = p - (nbig - 1);
            if (j == 1) length = q - (nsmall - 1);
            for (int r = 0; r < length; r++) out[len++] = ch;
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
