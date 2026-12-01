#include <stdio.h>
#include <string.h>

static char s[100005];
static int res[100005];

/* Return the alphabet position of the letter c: 'a' or 'A' is 1, 'z' or 'Z' is 26. */
int position_of(char c) {
    /* TODO: your code here */
    return 0;
}

/* Fill out[0..n-1] with position_of every letter of w, and return n. */
int letter_positions(const char *w, int *out) {
    int n = (int)strlen(w);
    for (int i = 0; i < n; i++) out[i] = 0;
    /* TODO: your code here */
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
