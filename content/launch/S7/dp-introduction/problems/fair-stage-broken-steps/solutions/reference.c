#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int stage_ways(int n, const int* broken, int m) {
    char* bad = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) bad[broken[i]] = 1;
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    for (int step = 1; step <= n; step++) {
        if (bad[step]) continue;
        for (int back = 1; back <= 3 && back <= step; back++) ways[step] += ways[step - back];
        ways[step] %= 1000000007;
    }
    int answer = (int)ways[n];
    free(bad);
    free(ways);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* broken = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &broken[i]);
    printf("%d\n", stage_ways(n, broken, m));
    free(broken);
    return 0;
}
