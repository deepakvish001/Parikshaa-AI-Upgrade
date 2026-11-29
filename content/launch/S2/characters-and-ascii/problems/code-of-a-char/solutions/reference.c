#include <stdio.h>

/* Every character is stored as a number: its ASCII code. */
int code_of(char c) {
    return (int)c;
}

/* 1 for 'a' or 'A', up to 26 for 'z' or 'Z'. 0 means c is not a letter. */
int alphabet_position(char c) {
    if (c >= 'a' && c <= 'z') return c - 'a' + 1;
    if (c >= 'A' && c <= 'Z') return c - 'A' + 1;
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
