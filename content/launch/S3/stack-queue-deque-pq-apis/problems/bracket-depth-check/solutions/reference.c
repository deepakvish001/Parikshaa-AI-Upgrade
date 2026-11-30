#include <stdio.h>
#include <stdlib.h>

/* C has no stack type: a char array and a top index do the job. st[top - 1] is the top,
   st[top++] = c pushes, top-- pops. top == 0 means the stack is empty. */
static char s[200005], st[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 12 + 1);
    size_t len = 0;
    for (int k = 0; k < t; k++) {
        if (scanf("%200004s", s) != 1) return 0;
        int top = 0, depth = 0, ok = 1;
        for (int i = 0; s[i]; i++) {
            char c = s[i];
            if (c == '(' || c == '[' || c == '{') {
                st[top++] = c;
                if (top > depth) depth = top;
            } else {
                char want = c == ')' ? '(' : c == ']' ? '[' : '{';
                if (top > 0 && st[top - 1] == want) top--;
                else { ok = 0; break; }
            }
        }
        if (ok && top == 0) len += sprintf(out + len, "YES %d\n", depth);
        else len += sprintf(out + len, "NO\n");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
