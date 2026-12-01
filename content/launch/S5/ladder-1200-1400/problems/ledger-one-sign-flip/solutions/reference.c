#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One pass with a stack of open brackets. For every term (a number or a bracket) we know its value
   v and its sign eff in the whole line (the product of the operators in front of it and of all the
   brackets around it). Changing the operator in front of that term changes the total by
   -2 * eff * v. The stack is kept in parallel arrays with a top index. */
long long best_after_one_flip(const char *s) {
    int n = (int)strlen(s);
    long long *value = malloc(sizeof(long long) * (n + 1));
    int *eff = malloc(sizeof(int) * (n + 1));
    int *gop = malloc(sizeof(int) * (n + 1));
    char *had = malloc(n + 1);
    int top = 0, op = 1, has_op = 0, i = 0;
    long long best = 0; /* changing nothing is allowed */
    value[0] = 0;
    eff[0] = 1;
    while (i < n) {
        char c = s[i];
        if (c >= '0' && c <= '9') {
            long long v = 0;
            while (i < n && s[i] >= '0' && s[i] <= '9') v = v * 10 + (s[i++] - '0');
            long long g = -2LL * eff[top] * op * v;
            value[top] += op * v;
            if (has_op && g > best) best = g;
            has_op = 0;
            continue;
        }
        if (c == '+' || c == '-') {
            op = (c == '+') ? 1 : -1;
            has_op = 1;
        } else if (c == '(') {
            top++;
            value[top] = 0;
            eff[top] = eff[top - 1] * op;
            gop[top] = op;
            had[top] = (char)has_op;
            op = 1;
            has_op = 0;
        } else {
            long long v = value[top];
            int e = eff[top], o = gop[top], h = had[top];
            top--;
            value[top] += o * v;
            if (h && -2LL * e * v > best) best = -2LL * e * v;
        }
        i++;
    }
    long long res = value[0] + best;
    free(value);
    free(eff);
    free(gop);
    free(had);
    return res;
}

static char buf[1 << 20];

int main(void) {
    if (scanf("%1048000s", buf) != 1) return 0;
    printf("%lld\n", best_after_one_flip(buf));
    return 0;
}
