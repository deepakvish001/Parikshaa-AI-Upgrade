#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_steps(int n, const char* now, const char* want) {
    long long balance = 0;
    long long steps = 0;
    for (int i = 0; i < n; i++) {
        int have = (now[i] == 'G') ^ (i & 1);
        int need = (want[i] == 'G') ^ (i & 1);
        balance += have - need;
        steps += llabs(balance);
    }
    return balance == 0 ? steps : -1;
}

static char now_row[100005], want_row[100005];

int main(void) {
    int n;
    if (scanf("%d %100000s %100000s", &n, now_row, want_row) != 3) return 0;
    printf("%lld\n", min_steps(n, now_row, want_row));
    return 0;
}
