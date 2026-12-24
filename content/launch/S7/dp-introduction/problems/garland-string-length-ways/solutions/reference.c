#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int garland_ways(int n, int lo, int hi) {
    const long long M = 1000000007;
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    long long window = 0;
    for (int i = 1; i <= n; i++) {
        if (i >= lo) window = (window + ways[i - lo]) % M;
        if (i > hi) window = (window - ways[i - hi - 1] + M) % M;
        ways[i] = window;
    }
    int answer = (int)ways[n];
    free(ways);
    return answer;
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    printf("%d\n", garland_ways(n, lo, hi));
    return 0;
}
