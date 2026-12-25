#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the row, or "-1", as a string to row (it has room for n + 3 characters). */
void pawn_row(int n, int k, char* row) {
    static const int extra[6] = {0, 1, 2, 1, 2, 1};
    const char *block = "001011", *back = "";
    int used = 0;
    if (k == n) {
        for (int i = 0; i < n; i++) row[i] = i < n / 2 ? '0' : '1';
        row[n] = 0;
        return;
    }
    if (k < 8 || (k == 9 && n % 6 == 0 && n > 18)) {
        strcpy(row, "-1");
        return;
    }
    if (k == 9 && n % 6 == 0) {
        strcpy(row, "001011100101110010");
        row[n] = 0;
        return;
    }
    if (k == 8) {
        block = "011001";
    } else if (k == 9) {
        back = "1";
    } else if (k == 10 && n % 6 == 4) {
        block = "010110";
        back = "10";
    } else {
        int more_ones = extra[(n - k + 6) % 6];
        int p = (k - 6 - more_ones) / 2;
        for (int i = 0; i < p; i++) row[used++] = '0';
        for (int i = 0; i < p + more_ones; i++) row[used++] = '1';
    }
    int length = n - used - (int)strlen(back);
    for (int i = 0; i < length; i++) row[used++] = block[i % 6];
    strcpy(row + used, back);
}

int main(void) {
    int t, n, k;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%d %d", &n, &k);
        char* row = (char*)malloc(n + 20);
        pawn_row(n, k, row);
        puts(row);
        free(row);
    }
    return 0;
}
