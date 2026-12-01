#include <stdio.h>

/* Return the ASCII code of the character c. */
int code_of(char c) {
    /* TODO: your code here */
    return 0;
}

/* Return 1..26 if c is a letter ('a' or 'A' is 1), else 0. */
int alphabet_position(char c) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        char c;
        scanf(" %c", &c);
        int pos = alphabet_position(c);
        if (pos > 0) printf("%d %d\n", code_of(c), pos);
        else printf("%d -\n", code_of(c));
    }
    return 0;
}
