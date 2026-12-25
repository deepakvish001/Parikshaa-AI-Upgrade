#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* Return the number of different non-empty subsequences of s, modulo MOD. */
long long count_leftovers(const char* s) {
    long long ends[26] = {0};
    long long total = 0;
    for (int i = 0; s[i]; i++) {
        long long fresh = (total + 1) % MOD;
        long long old = ends[s[i] - 'a'];
        total = (total + fresh - old + MOD) % MOD;
        ends[s[i] - 'a'] = fresh;
    }
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100000s", s) != 1) return 0;
    printf("%lld\n", count_leftovers(s));
    return 0;
}
