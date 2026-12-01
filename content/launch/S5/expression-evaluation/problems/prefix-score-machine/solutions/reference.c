#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Evaluates one prefix line in place. tok[0..n-1] point into the line. */
long long evaluate_prefix(char **tok, int n, long long *stk) {
    /* Prefix: scan from the RIGHT end. A number is pushed; an operator pops its two operands. */
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        char *s = tok[i];
        if (s[1] == '\0' && (s[0] == '+' || s[0] == '-' || s[0] == '*')) {
            /* The operand pushed last is the one written first: the LEFT operand. */
            long long a = stk[--top];
            long long b = stk[--top];
            long long val;
            if (s[0] == '+') val = a + b;
            else if (s[0] == '-') val = a - b;
            else val = a * b;
            stk[top++] = val;
        } else {
            stk[top++] = atoll(s);
        }
    }
    return stk[top - 1];
}

int main(void) {
    /* Read the whole input, then cut it into lines and tokens. */
    size_t cap = 1 << 20, len = 0;
    char *buf = malloc(cap);
    size_t r;
    while ((r = fread(buf + len, 1, cap - len - 1, stdin)) > 0) {
        len += r;
        if (cap - len < 2) { cap *= 2; buf = realloc(buf, cap); }
    }
    buf[len] = '\0';
    char **tok = malloc(sizeof(char *) * (len / 2 + 2));
    long long *stk = malloc(sizeof(long long) * (len / 2 + 2));
    char *p = buf;
    char *nl = strchr(p, '\n');
    *nl = '\0';
    int t = atoi(p);
    p = nl + 1;
    for (int q = 0; q < t; q++) {
        nl = strchr(p, '\n');
        if (nl) *nl = '\0';
        int n = 0;
        for (char *w = strtok(p, " \r"); w; w = strtok(NULL, " \r")) tok[n++] = w;
        printf("%lld\n", evaluate_prefix(tok, n, stk));
        p = nl ? nl + 1 : p + strlen(p);
    }
    return 0;
}
