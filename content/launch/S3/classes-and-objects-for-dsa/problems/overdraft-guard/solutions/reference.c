#include <stdio.h>
#include <stdlib.h>

/* C has no private fields: the rule lives in the two functions, and main only calls them. */
typedef struct {
    long long balance;
} Account;

void deposit(Account *a, long long x) { a->balance += x; }

int withdraw(Account *a, long long x) {
    if (x > a->balance) return 0;
    a->balance -= x;
    return 1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    Account *acc = calloc((size_t)n + 1, sizeof(Account));
    long long rejected = 0;
    char op[4];
    for (int j = 0; j < q; j++) {
        int i;
        long long x;
        if (scanf("%3s %d %lld", op, &i, &x) != 3) break;
        if (op[0] == 'd') deposit(&acc[i], x);
        else if (!withdraw(&acc[i], x)) rejected++;
    }
    char *out = malloc((size_t)n * 16 + 32);
    size_t len = 0;
    for (int i = 1; i <= n; i++) len += sprintf(out + len, i > 1 ? " %lld" : "%lld", acc[i].balance);
    len += sprintf(out + len, "\n%lld\n", rejected);
    fwrite(out, 1, len, stdout);
    free(acc);
    free(out);
    return 0;
}
