#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_packings(const char* s) {
    int n = strlen(s);
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    for (int i = 2; i <= n; i++) {
        long long total = 0;
        if (s[i - 1] == s[i - 2]) {
            total += ways[i - 2];
            if (i >= 3 && s[i - 2] == s[i - 3]) total += ways[i - 3];
        }
        ways[i] = total % 1000000007;
    }
    long long answer = ways[n];
    free(ways);
    return answer;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    printf("%lld\n", count_packings(s));
    return 0;
}
