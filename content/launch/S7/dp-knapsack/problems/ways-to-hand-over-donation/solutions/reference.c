#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_ways(int n, int x, const int* note) {
    const int mod = 1000000007;
    int* ways = (int*)calloc(x + 1, sizeof(int));
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = note[i]; s <= x; s++) ways[s] = (ways[s] + ways[s - note[i]]) % mod;
    }
    int answer = ways[x];
    free(ways);
    return answer;
}

int main(void) {
    int n, x, note[100];
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &note[i]);
    printf("%d\n", count_ways(n, x, note));
    return 0;
}
