#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char tok[200000][8];
static long long st[200000];

/* tok[0..k-1] holds the tokens of one expression. */
long long evaluate_postfix(int k) {
    int sz = 0; /* st[sz - 1] is the top */
    for (int i = 0; i < k; i++) {
        char c = tok[i][0];
        if (tok[i][1] == '\0' && (c == '+' || c == '-' || c == '*')) {
            long long b = st[--sz]; /* the first pop is the RIGHT operand */
            long long a = st[--sz]; /* the second pop is the LEFT operand */
            long long r;
            if (c == '+') r = a + b;
            else if (c == '-') r = a - b;
            else r = a * b;
            st[sz++] = r;
        } else {
            st[sz++] = atoll(tok[i]);
        }
    }
    return st[sz - 1];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int k;
        scanf("%d", &k);
        for (int i = 0; i < k; i++) scanf("%7s", tok[i]);
        printf("%lld\n", evaluate_postfix(k));
    }
    return 0;
}
