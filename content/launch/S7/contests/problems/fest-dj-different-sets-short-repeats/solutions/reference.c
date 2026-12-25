#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* s is the practice list, k the most equal songs in a row. Returns the count modulo MOD. */
long long count_sets(const char* s, int k) {
    long long ends[26][10] = {{0}};
    long long group[26] = {0};
    long long total = 0;
    for (int i = 0; s[i]; i++) {
        int c = s[i] - 'a';
        long long first = (1 + total - group[c] + MOD) % MOD;
        long long dropped = ends[c][k - 1];
        for (int r = k - 1; r > 0; r--) ends[c][r] = ends[c][r - 1];
        ends[c][0] = first;
        long long fresh = (group[c] + first - dropped + MOD) % MOD;
        total = (total + fresh - group[c] + MOD) % MOD;
        group[c] = fresh;
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char* s = (char*)malloc(n + 2);
    if (scanf("%s", s) != 1) return 0;
    printf("%lld\n", count_sets(s, k));
    free(s);
    return 0;
}
