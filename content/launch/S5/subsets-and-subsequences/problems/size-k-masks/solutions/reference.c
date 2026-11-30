#include <stdio.h>
#include <string.h>

/* At most C(16, 8) = 12870 lines of at most 53 characters: about 700 KB. */
static char out[800000];
static int len = 0;
static char names[16][6];

/* How many of the bits 0 .. n - 1 of mask are 1 (how many students are in the team). */
int count_bits(int mask, int n) {
    int ones = 0;
    for (int i = 0; i < n; i++)
        if ((mask >> i) & 1) ones++;
    return ones;
}

/* Write the mask in decimal, then the name of every student whose bit is 1, from bit 0 up. */
void team_line(int mask, int n) {
    len += sprintf(out + len, "%d", mask);
    for (int i = 0; i < n; i++)
        if ((mask >> i) & 1) len += sprintf(out + len, " %s", names[i]);
    out[len++] = '\n';
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%5s", names[i]);
    int teams = 0;
    /* Every mask from 0 to 2^n - 1, the full mask included, is one subset of the students. */
    for (int mask = 0; mask < (1 << n); mask++) {
        if (count_bits(mask, n) == k) {
            team_line(mask, n);
            teams++;
        }
    }
    fwrite(out, 1, len, stdout);
    printf("%d\n", teams);
    return 0;
}
