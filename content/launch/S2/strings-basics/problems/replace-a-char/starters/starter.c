#include <stdio.h>
#include <string.h>

/* Change s in place: replace every character x with y. */
void replace_char(char *s, char x, char y) {
    /* TODO: your code here */
}

static char s[200010];

int main(void) {
    char x, y;
    if (scanf("%200005s %c %c", s, &x, &y) != 3) return 0;
    replace_char(s, x, y);
    puts(s);
    return 0;
}
