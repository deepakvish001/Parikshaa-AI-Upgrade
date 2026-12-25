#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CAP 2000000000000000LL
#define LONGEST 40

static long long counts[LONGEST][2000];
static char ok[2000], next_ok[2000];

/* Numbers with digit d here: the lower digits send up a carry c, and the front part accepts the next carry. */
static long long block(int p, int d, const long long* below) {
    long long found = 0;
    for (int c = 0; c < p; c++) {
        int y = p * d + c;
        if (y % 10 != d && ok[y / 10]) {
            found += below[c];
            if (found > CAP) found = CAP;
        }
    }
    return found;
}

/* Writes the code into the string `code` (room for 64 characters), or "-1". */
void kth_code(int p, long long q, char* code) {
    if (p % 10 == 1) {
        strcpy(code, "-1");
        return;
    }
    for (int c = 0; c < p; c++) ok[c] = 1;
    counts[0][0] = 1;
    int top = 0;
    while (1) {
        long long total = 0;
        for (int d = 1; d < 10; d++) total += block(p, d, counts[top]);
        if (q <= total) break;
        q -= total;
        for (int c = 0; c < p; c++) {
            if (counts[top][c] == 0) continue;
            for (int d = 0; d < 10; d++) {
                int y = p * d + c;
                if (y % 10 == d) continue;
                counts[top + 1][y / 10] += counts[top][c];
                if (counts[top + 1][y / 10] > CAP) counts[top + 1][y / 10] = CAP;
            }
        }
        top++;
    }
    int length = 0;
    for (int at = top; at >= 0; at--) {
        int d = length == 0 ? 1 : 0;
        while (1) {
            long long here = block(p, d, counts[at]);
            if (q <= here) break;
            q -= here;
            d++;
        }
        code[length++] = (char)('0' + d);
        for (int c = 0; c < p; c++) {
            int y = p * d + c;
            next_ok[c] = y % 10 != d && ok[y / 10];
        }
        memcpy(ok, next_ok, p);
    }
    code[length] = 0;
}

int main(void) {
    int p;
    long long q;
    char code[64];
    if (scanf("%d %lld", &p, &q) != 2) return 0;
    kth_code(p, q, code);
    printf("%s\n", code);
    return 0;
}
