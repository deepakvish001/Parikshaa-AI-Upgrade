#include <stdio.h>
#include <string.h>

static char s[16], expr[40];
static int n, count_found;
static long long T, rest[16], pow10_[16];

static long long abs_ll(long long x) { return x < 0 ? -x : x; }

/* done: the sum of the finished numbers; last: the number being written, with its sign.
   len is the length of expr so far. Every expression found is printed at once. */
void build(int i, long long done, long long last, int len) {
    /* Base case: every digit is used, so last is finished too. */
    if (i == n) {
        if (done + last == T) {
            expr[len] = '\0';
            printf("%s\n", expr);
            count_found++;
        }
        return;
    }
    /* Bound: whatever comes next changes done by at most |last| * 10^(n - i) + rest[i]. */
    if (abs_ll(T - done) > abs_ll(last) * pow10_[n - i] + rest[i]) return;
    int d = s[i] - '0';
    /* Choice 1, nothing: the digit joins last. Not after a lone 0 (no leading zeros). */
    if (last != 0) {
        expr[len] = s[i];
        build(i + 1, done, last > 0 ? last * 10 + d : last * 10 - d, len + 1);
    }
    /* Choice 2, '+': last is finished, a new positive number starts. */
    expr[len] = '+';
    expr[len + 1] = s[i];
    build(i + 1, done + last, d, len + 2);
    /* Choice 3, '-': last is finished, a new negative number starts. */
    expr[len] = '-';
    expr[len + 1] = s[i];
    build(i + 1, done + last, -d, len + 2);
}

/* Prints every expression for s and T in order and returns how many there are. */
int find_expressions(void) {
    n = (int)strlen(s);
    pow10_[0] = 1;
    for (int j = 1; j <= n; j++) pow10_[j] = pow10_[j - 1] * 10;
    rest[n] = 0;
    for (int i = n - 1; i >= 0; i--) rest[i] = (s[i] - '0') * pow10_[n - 1 - i] + rest[i + 1];
    count_found = 0;
    expr[0] = s[0];
    build(1, 0, s[0] - '0', 1);
    return count_found;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%15s %lld", s, &T);
        printf("%d\n", find_expressions());
    }
    return 0;
}
