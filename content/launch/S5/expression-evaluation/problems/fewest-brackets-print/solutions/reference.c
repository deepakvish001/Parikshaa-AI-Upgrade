#include <stdio.h>
#include <string.h>

#define MAXN 200005

/* Precedence: ^ binds tightest, then * /, then + -. A letter (a leaf) never needs brackets: level 4. */
static int prec_of(char c) {
    if (c == '+' || c == '-') return 1;
    if (c == '*' || c == '/') return 2;
    if (c == '^') return 3;
    return 4;
}

static int lft[MAXN], rgt[MAXN], stk[MAXN], todo[3 * MAXN];
static char wrap[MAXN];

/* Writes the infix form of postfix s with the fewest brackets into out. */
void fewest_brackets(const char *s, char *out) {
    int n = (int)strlen(s), top = 0, k = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        lft[i] = -1;
        wrap[i] = 0;
        if (prec_of(c) < 4) {
            int b = stk[--top]; /* right operand: pushed last */
            int a = stk[--top];
            lft[i] = a;
            rgt[i] = b;
            int p = prec_of(c), pa = prec_of(s[a]), pb = prec_of(s[b]);
            wrap[a] = pa < p || (pa == p && c == '^');
            wrap[b] = pb < p || (pb == p && c != '^');
        }
        stk[top++] = i;
    }
    /* In-order walk: x >= 0 visit node x; -1 write ')'; -2 - k write the operator s[k]. */
    int tt = 0;
    todo[tt++] = stk[0];
    while (tt > 0) {
        int x = todo[--tt];
        if (x == -1) out[k++] = ')';
        else if (x < -1) out[k++] = s[-2 - x];
        else {
            if (wrap[x]) { out[k++] = '('; todo[tt++] = -1; }
            if (lft[x] == -1) out[k++] = s[x];
            else {
                todo[tt++] = rgt[x];
                todo[tt++] = -2 - x;
                todo[tt++] = lft[x];
            }
        }
    }
    out[k] = '\0';
}

static char s[MAXN], out[3 * MAXN];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        scanf("%200004s", s);
        fewest_brackets(s, out);
        puts(out);
    }
    return 0;
}
