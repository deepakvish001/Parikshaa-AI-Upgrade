#include <stdio.h>
#include <string.h>

static char s[100005];

/* Return the i-th character of w (n characters long), counting from 1,
   or 0 if there is no i-th character. */
char nth_char(const char *w, int n, int i) {
    /* TODO: your code here */
    return 0;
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
