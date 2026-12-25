#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i] is the XOR of shades i and i+1 (0-indexed). Writes the n shades into row. */
void restore_row(int n, const int* d, int* row) {
    row[0] = 0;
    for (int i = 1; i < n; i++) row[i] = row[i - 1] ^ d[i - 1];  // viz: walk
    int first = 0;
    for (int bit = 0; bit < 30; bit++) {
        int ones = 0;
        for (int i = 0; i < n; i++) ones += (row[i] >> bit) & 1;
        if (2 * ones > n) first |= 1 << bit;
    }
    for (int i = 0; i < n; i++) row[i] ^= first;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(sizeof(int) * n);
    int* row = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n - 1; i++) scanf("%d", &d[i]);
    restore_row(n, d, row);
    for (int i = 0; i < n; i++) printf("%d%c", row[i], i + 1 < n ? ' ' : '\n');
    free(d);
    free(row);
    return 0;
}
