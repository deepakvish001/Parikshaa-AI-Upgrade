#include <stdio.h>
#include <string.h>

#define MAXN 200005

/* Levels: + - lowest, then * /, then unary minus 'u', then ^ (the strongest). ^ groups right to left. */
static int prec_of(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    if (op == 'u') return 3;
    return 4;
}

static int hts[MAXN];
static char ops[MAXN];
static int htop, otop;

static void apply_top(void) {
    char op = ops[--otop];
    if (op == 'u') {
        hts[htop - 1] += 1;
        return;
    }
    int b = hts[--htop];
    int a = hts[--htop];
    hts[htop++] = (a > b ? a : b) + 1;
}

/* Returns the number of rounds the counters need for the expression s. */
int count_rounds(const char *s) {
    int expect = 1;
    htop = otop = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= 'a' && c <= 'z') {
            hts[htop++] = 0;
            expect = 0;
        } else if (c == '(') {
            ops[otop++] = c;
        } else if (c == ')') {
            while (ops[otop - 1] != '(') apply_top();
            otop--;
            expect = 0;
        } else if (c == '-' && expect) {
            ops[otop++] = 'u';
        } else {
            int p = prec_of(c);
            while (otop > 0 && ops[otop - 1] != '(' &&
                   (prec_of(ops[otop - 1]) > p || (prec_of(ops[otop - 1]) == p && c != '^')))
                apply_top();
            ops[otop++] = c;
            expect = 1;
        }
    }
    while (otop > 0) apply_top();
    return hts[htop - 1];
}

static char s[MAXN];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        scanf("%200004s", s);
        printf("%d\n", count_rounds(s));
    }
    return 0;
}
