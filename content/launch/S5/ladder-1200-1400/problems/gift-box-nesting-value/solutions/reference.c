#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static char s[400005];

long long box_value(const char* s, int n) {
    /* st[k] is the value collected inside the k-th box that is still open; st[0] is the table. */
    long long* st = malloc(sizeof(long long) * (n / 2 + 2));
    int top = 0;
    st[0] = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') {
            st[++top] = 0;
        } else {
            long long inside = st[top--];
            long long val = (s[i - 1] == '(') ? 1 : 2 * inside % MOD;
            st[top] = (st[top] + val) % MOD;
        }
    }
    long long ans = st[0];
    free(st);
    return ans;
}

int main(void) {
    if (scanf("%400000s", s) != 1) return 0;
    printf("%lld\n", box_value(s, (int)strlen(s)));
    return 0;
}
