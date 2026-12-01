#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 200005

/* C has no easy string stack, so we build the tree and write it out in prefix order
   (node, left, right) with an explicit stack. Same answer as the stack of strings. */
static int lft[MAXN], rgt[MAXN], stk[MAXN], todo[MAXN];

void to_prefix(const char *s, char *out) {
    int n = (int)strlen(s), top = 0, k = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == '+' || c == '-' || c == '*' || c == '/' || c == '^') {
            rgt[i] = stk[--top];  /* right operand: pushed last */
            lft[i] = stk[--top];
        }
        stk[top++] = i;  /* node i is now a finished operand */
    }
    /* Pre-order walk: write the node, then its left subtree, then its right subtree. */
    int tt = 0;
    todo[tt++] = stk[0];
    while (tt > 0) {
        int x = todo[--tt];
        char c = s[x];
        out[k++] = c;
        if (c == '+' || c == '-' || c == '*' || c == '/' || c == '^') {
            todo[tt++] = rgt[x];  /* pushed first, so it is written after the left subtree */
            todo[tt++] = lft[x];
        }
    }
    out[k] = '\0';
}

static char s[MAXN], out[MAXN];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        scanf("%200004s", s);
        to_prefix(s, out);
        puts(out);
    }
    return 0;
}
