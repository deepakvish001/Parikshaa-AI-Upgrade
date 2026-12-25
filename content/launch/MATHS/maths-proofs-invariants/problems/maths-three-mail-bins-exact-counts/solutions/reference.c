#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the moves (letters A, B, C) into out and return their number, or return -1. */
int bin_moves(int a, int b, int c, int x, int y, int z, char* out) {
    int have[3] = {a, b, c};
    int change[3] = {x - a, y - b, z - c};
    out[0] = 0;
    if (!change[0] && !change[1] && !change[2]) return 0;
    if (change[0] + change[1] + change[2] != 0 || (change[0] - change[1]) % 3 != 0) return -1;
    if ((a == 0) + (b == 0) + (c == 0) >= 2) return -1;
    int total = 0;
    for (int i = 0; i < 3; i++) total = -change[i] > total ? -change[i] : total;
    while ((change[0] + total) % 3 != 0) total++;
    int owed[3];
    for (int i = 0; i < 3; i++) owed[i] = (change[i] + total) / 3;
    int made = 0;
    while (made < total) {
        for (int i = 0; i < 3; i++) {
            int j = (i + 1) % 3, k = (i + 2) % 3;
            if (owed[i] && have[j] && have[k]) {
                owed[i]--;
                have[i] += 2;
                have[j]--;
                have[k]--;
                out[made++] = "ABC"[i];
                break;
            }
        }
    }
    out[made] = 0;
    return made;
}

int main(void) {
    int a, b, c, x, y, z;
    if (scanf("%d %d %d %d %d %d", &a, &b, &c, &x, &y, &z) != 6) return 0;
    static char out[400000];
    int made = bin_moves(a, b, c, x, y, z, out);
    printf("%d\n", made);
    if (made > 0) printf("%s\n", out);
    return 0;
}
