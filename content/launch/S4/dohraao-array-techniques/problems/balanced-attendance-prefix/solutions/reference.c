#include <stdio.h>

static char s[800005];

int main(void) {
    int n;
    if (scanf("%d %800000s", &n, s) != 2) return 0;
    /* bal = (P so far) - (A so far). A leave day L changes nothing. */
    int bal = 0, count = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'P') bal++;
        else if (s[i] == 'A') bal--;
        if (bal == 0) count++; /* days 1..i+1 have as many P as A */
    }
    printf("%d\n", count);
    return 0;
}
