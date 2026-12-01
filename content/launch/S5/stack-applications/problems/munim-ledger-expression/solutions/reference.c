#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define MAXLEN 200005

static char s[MAXLEN];
static long long nums[MAXLEN];
static char ops[MAXLEN];
static int n_top, o_top;

/* Precedence: unary minus 'u' binds tightest, then '*', then binary '+' and '-'. */
static int prec(char op) {
    if (op == 'u') return 3;
    if (op == '*') return 2;
    return 1;
}

/* Pop one operator and its operand(s), push the result back on nums. */
static void reduce_top(void) {
    char op = ops[--o_top];
    long long right = nums[--n_top];
    long long val;
    if (op == 'u') {
        val = (MOD - right) % MOD;
    } else {
        long long left = nums[--n_top];
        if (op == '+') val = (left + right) % MOD;
        else if (op == '-') val = ((left - right) % MOD + MOD) % MOD; /* C % can be negative */
        else val = left * right % MOD;
    }
    nums[n_top++] = val;
}

static long long evaluate(const char *e) {
    int n = (int)strlen(e);
    int i = 0;
    int expect_operand = 1;
    n_top = 0;
    o_top = 0;
    while (i < n) {
        char c = e[i];
        if (c >= '0' && c <= '9') {
            long long v = 0;
            while (i < n && e[i] >= '0' && e[i] <= '9') v = v * 10 + (e[i++] - '0');
            nums[n_top++] = v % MOD;
            expect_operand = 0;
            continue;
        }
        if (c == '(') {
            ops[o_top++] = c;
        } else if (c == ')') {
            while (ops[o_top - 1] != '(') reduce_top();
            o_top--;
            expect_operand = 0;
        } else if (c == '-' && expect_operand) {
            ops[o_top++] = 'u'; /* unary minus: a prefix operator, pop nothing */
        } else {
            while (o_top > 0 && ops[o_top - 1] != '(' && prec(ops[o_top - 1]) >= prec(c)) reduce_top();
            ops[o_top++] = c;
            expect_operand = 1;
        }
        i++;
    }
    while (o_top > 0) reduce_top();
    return nums[n_top - 1];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%200004s", s);
        printf("%lld\n", evaluate(s));
    }
    return 0;
}
