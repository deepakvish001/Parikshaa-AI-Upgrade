#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, d[26];
        char s[32];
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &d[i]);
        scanf("%31s", s);
        int hard = -1; /* the largest solved difficulty, -1 if none */
        for (int i = 0; i < n; i++)
            if (s[i] == '1' && d[i] > hard) hard = d[i];
        /* Insertion sort of the unsolved letters by (difficulty, letter): at most 26 of them. */
        int rest[26], m = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] != '0') continue;
            int j = m++;
            while (j > 0 && d[rest[j - 1]] > d[i]) {
                rest[j] = rest[j - 1];
                j--;
            }
            rest[j] = i; /* letters arrive in increasing order, so equal difficulties keep letter order */
        }
        int printed = 0, above = 0;
        for (int k = 0; k < m; k++) {
            int i = rest[k];
            int take = 0;
            if (d[i] <= hard) take = 1;
            else if (above < 2) { take = 1; above++; }
            if (take) {
                printf(printed ? " %c" : "%c", 'A' + i);
                printed++;
            }
        }
        printf(printed ? "\n" : "none\n");
    }
    return 0;
}
