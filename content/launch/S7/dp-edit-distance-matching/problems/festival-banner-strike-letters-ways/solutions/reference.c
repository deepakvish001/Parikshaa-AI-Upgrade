#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_ways(const char* s, const char* t) {
    const int mod = 1000000007;
    int m = strlen(t);
    int* ways = (int*)calloc(m + 1, sizeof(int));
    ways[0] = 1;
    for (; *s; s++) {
        for (int j = m; j >= 1; j--)
            if (t[j - 1] == *s) ways[j] = (ways[j] + ways[j - 1]) % mod;
    }
    int answer = ways[m];
    free(ways);
    return answer;
}

static char first[2005], second[1005];

int main(void) {
    if (scanf("%2004s %1004s", first, second) != 2) return 0;
    printf("%d\n", count_ways(first, second));
    return 0;
}
