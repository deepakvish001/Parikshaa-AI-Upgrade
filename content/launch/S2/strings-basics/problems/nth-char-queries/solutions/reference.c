#include <stdio.h>
#include <string.h>

static char s[100005];

/* Position i counts from 1, so it lives in box i - 1. It exists only when 1 <= i <= n.
   Returns the character, or 0 when the position is outside the word. */
char nth_char(const char *w, int n, int i) {
    if (i < 1 || i > n) return 0;
    return w[i - 1];
}

int main(void) {
    int q;
    if (scanf("%100000s %d", s, &q) != 2) return 0;
    int n = (int)strlen(s);
    while (q--) {
        int i;
        scanf("%d", &i);
        char c = nth_char(s, n, i);
        if (c == 0) puts("OUT");
        else printf("%c\n", c);
    }
    return 0;
}
