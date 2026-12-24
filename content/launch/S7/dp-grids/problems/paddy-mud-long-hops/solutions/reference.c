#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* farm[i] is row i of length m: '.' dry, '#' muddy. Return the number of ways modulo 10^9+7. */
int count_routes(int n, int m, char** farm, int jump) {
    const long long mod = 1000000007;
    int* ways = (int*)calloc((size_t)n * m, sizeof(int));
    long long* down = (long long*)calloc(m, sizeof(long long));
    for (int i = 0; i < n; i++) {
        long long side = 0;
        for (int j = 0; j < m; j++) {
            if (j > jump) side -= ways[i * m + j - jump - 1];
            if (i > jump) down[j] -= ways[(i - jump - 1) * m + j];
            if (farm[i][j] == '.') ways[i * m + j] = (i == 0 && j == 0) ? 1 : (int)((side + down[j]) % mod);
            side += ways[i * m + j];
            down[j] += ways[i * m + j];
        }
    }
    int answer = ways[(size_t)n * m - 1];
    free(ways);
    free(down);
    return answer;
}

int main(void) {
    int n, m, jump;
    if (scanf("%d %d %d", &n, &m, &jump) != 3) return 0;
    char** farm = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        farm[i] = (char*)malloc(m + 1);
        scanf("%s", farm[i]);
    }
    printf("%d\n", count_routes(n, m, farm, jump));
    return 0;
}
