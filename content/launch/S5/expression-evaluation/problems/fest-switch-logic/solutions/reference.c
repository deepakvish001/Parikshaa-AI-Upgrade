#include <stdio.h>
#include <string.h>

#define MAXN 200005

/* ! binds tightest, then &, then ^, then |, and > (implies) is the weakest. */
static int prec_of(char op) {
    if (op == '!') return 4;
    if (op == '&') return 3;
    if (op == '^') return 2;
    if (op == '|') return 1;
    return 0;
}

static int vals[MAXN];
static char ops[MAXN];
static int vtop, otop;

static void apply_top(void) {
    char op = ops[--otop];
    if (op == '!') {
        vals[vtop - 1] = 1 - vals[vtop - 1];
        return;
    }
    int b = vals[--vtop];
    int a = vals[--vtop];
    int v;
    if (op == '&') v = a & b;
    else if (op == '^') v = a ^ b;
    else if (op == '|') v = a | b;
    else v = (1 - a) | b;
    vals[vtop++] = v;
}

/* Returns 'T' or 'F'. */
char evaluate(const char *s) {
    vtop = otop = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == 'T' || c == 'F') vals[vtop++] = c == 'T';
        else if (c == '(' || c == '!') ops[otop++] = c;
        else if (c == ')') {
            while (ops[otop - 1] != '(') apply_top();
            otop--;
        } else {
            while (otop > 0 && ops[otop - 1] != '(' &&
                   (prec_of(ops[otop - 1]) > prec_of(c) || (prec_of(ops[otop - 1]) == prec_of(c) && c != '>')))
                apply_top();
            ops[otop++] = c;
        }
    }
    while (otop > 0) apply_top();
    return vals[vtop - 1] ? 'T' : 'F';
}

static char s[MAXN];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        scanf("%200004s", s);
        putchar(evaluate(s));
        putchar('\n');
    }
    return 0;
}
