#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the single character that the rule gives. */
char read_card(const char* rule) {
    static char st[100005];
    int top = 0;
    for (int i = (int)strlen(rule) - 1; i >= 0; i--) {
        char ch = rule[i];
        if (top > 0 && st[top - 1] == '?') {
            char yes = st[top - 2];
            char no = st[top - 4];
            top -= 4;
            st[top++] = ch == 'T' ? yes : no;
        } else {
            st[top++] = ch;
        }
    }
    return st[top - 1];
}

int main(void) {
    static char rule[100005];
    if (scanf("%100004s", rule) != 1) return 0;
    printf("%c\n", read_card(rule));
    return 0;
}
