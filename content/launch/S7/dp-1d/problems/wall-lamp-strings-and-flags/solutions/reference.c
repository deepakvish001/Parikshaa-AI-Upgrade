#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_walls(int n, int L) {
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long total = ways[i - 1];
        if (i == L) total += 1;
        else if (i > L) total += ways[i - L - 1];
        ways[i] = total % 1000000007;
    }
    long long answer = ways[n];
    free(ways);
    return answer;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    printf("%lld\n", count_walls(n, L));
    return 0;
}
