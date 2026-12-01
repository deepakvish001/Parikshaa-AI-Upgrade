#include <stdio.h>
#include <string.h>

static char s[100005];
static int res[100005];

/* Each group counts from its own first letter: 'a' or 'A' is 1, 'z' or 'Z' is 26. */
int position_of(char c) {
    if (c >= 'a' && c <= 'z') return c - 'a' + 1;
    return c - 'A' + 1;
}

/* Fills out[0..n-1] with the positions and returns n. */
int letter_positions(const char *w, int *out) {
    int n = (int)strlen(w);
    for (int i = 0; i < n; i++) out[i] = position_of(w[i]);
    return n;
}

int main(void) {
    if (scanf("%100004s", s) != 1) return 0;
    int n = letter_positions(s, res);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", res[i]);
    }
    putchar('\n');
    return 0;
}
