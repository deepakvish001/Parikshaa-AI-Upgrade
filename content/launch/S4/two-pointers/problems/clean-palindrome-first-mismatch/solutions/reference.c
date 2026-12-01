#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[100010];

static int keep(char c) {
    /* Letters and digits are kept; spaces and punctuation are skipped. */
    return isalnum((unsigned char)c) != 0;
}

int main(void) {
    if (!fgets(s, sizeof s, stdin)) return 0;
    int t = atoi(s);
    for (int i = 0; i < t; i++) {
        if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
        int len = (int)strlen(s);
        while (len > 0 && (s[len - 1] == '\n' || s[len - 1] == '\r')) s[--len] = '\0';
        /* Positions printed are 1-based places in the original line. */
        int l = 0, r = len - 1, bad = 0;
        while (l < r) {
            if (!keep(s[l])) {
                l++;
            } else if (!keep(s[r])) {
                r--;
            } else {
                if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {
                    bad = 1;
                    break;
                }
                l++;
                r--;
            }
        }
        if (bad) printf("NO %d %d\n", l + 1, r + 1);
        else printf("YES\n");
    }
    return 0;
}
