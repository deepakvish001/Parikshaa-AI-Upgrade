#include <stdio.h>
#include <string.h>

/* Returns the most values ever on the stack, or -1 if the postfix line is broken. */
int slots_needed(const char *s) {
    int height = 0, best = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '+' || c == '-' || c == '*' || c == '/') {
            if (height < 2) return -1;
            height -= 1; /* pops two values, pushes one */
        } else {
            height += 1;
            if (height > best) best = height;
        }
    }
    if (height != 1) return -1;
    return best;
}

static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        scanf("%200004s", s);
        int r = slots_needed(s);
        if (r == -1) puts("INVALID");
        else printf("%d\n", r);
    }
    return 0;
}
