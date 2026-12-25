#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 1 if some pair of brackets in s is useless, else 0. */
int useless_pair(const char* s) {
    size_t length = strlen(s);
    char* has_op = (char*)malloc(length + 1);
    int top = 0, found = 0;
    for (size_t i = 0; i < length && !found; i++) {
        char ch = s[i];
        if (ch == '(') {
            has_op[top++] = 0;
        } else if (ch == ')') {
            if (!has_op[--top]) found = 1;
        } else if ((ch < 'a' || ch > 'z') && top > 0) {
            has_op[top - 1] = 1;
        }
    }
    free(has_op);
    return found;
}

int main(void) {
    static char s[100005];
    if (scanf("%100000s", s) != 1) return 0;
    printf("%s\n", useless_pair(s) ? "yes" : "no");
    return 0;
}
