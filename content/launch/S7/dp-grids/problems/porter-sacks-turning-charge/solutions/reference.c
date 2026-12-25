#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* crowd holds the grid row by row (n * m numbers). Return the smallest total cost. */
long long cheapest_carry(int n, int m, const int* crowd, int turn) {
    const long long big = 1000000000000LL;
    long long* down = (long long*)malloc(m * sizeof(long long));
    long long* right = (long long*)malloc(m * sizeof(long long));
    for (int j = 0; j < m; j++) down[j] = right[j] = big;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long new_down = down[j] < right[j] + turn ? down[j] : right[j] + turn;
            long long new_right = big;
            if (j > 0) new_right = right[j - 1] < down[j - 1] + turn ? right[j - 1] : down[j - 1] + turn;
            if (i == 0 && j == 0) new_down = new_right = 0;
            down[j] = new_down + crowd[i * m + j];
            right[j] = new_right + crowd[i * m + j];
        }
    }
    long long answer = down[m - 1] < right[m - 1] ? down[m - 1] : right[m - 1];
    free(down);
    free(right);
    return answer;
}

int main(void) {
    int n, m, turn;
    if (scanf("%d %d %d", &n, &m, &turn) != 3) return 0;
    int* crowd = (int*)malloc((size_t)n * m * sizeof(int));
    for (int i = 0; i < n * m; i++) scanf("%d", &crowd[i]);
    printf("%lld\n", cheapest_carry(n, m, crowd, turn));
    free(crowd);
    return 0;
}
