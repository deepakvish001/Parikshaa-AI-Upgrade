#include <stdio.h>
#include <string.h>

/* A C char array can change, so we change s in place. */
void replace_char(char *s, char x, char y) {
    int n = (int)strlen(s);
    for (int i = 0; i < n; i++) {
        if (s[i] == x) s[i] = y;
    }
}

static char s[200010];

int main(void) {
    char x, y;
    if (scanf("%200005s %c %c", s, &x, &y) != 3) return 0;
    replace_char(s, x, y);
    puts(s);
    return 0;
}
