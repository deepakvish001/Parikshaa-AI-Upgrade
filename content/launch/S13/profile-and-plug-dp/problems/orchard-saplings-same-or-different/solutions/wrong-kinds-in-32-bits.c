#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* right[i] and down[i] are strings of the signs = ! . Returns the count modulo 10^9 + 7. */
int planting_ways(int n, int m, long long k, char right[][8], char down[][8]) {
    const long long mod = 1000000007;
    k = ((int)k % mod + mod) % mod;
    /* a state has 3 bits for the label of each column, 0 = forgotten; slot gives its place in the list */
    int cells = 1 << (3 * m), size = 1;
    int* slot = (int*)malloc(cells * sizeof(int));
    memset(slot, -1, cells * sizeof(int));
    static int lists[2][5000];
    static long long sums[2][5000];
    int now = 0;
    lists[0][0] = 0;
    sums[0][0] = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            char left_sign = j ? right[i][j - 1] : '.', up_sign = i ? down[i - 1][j] : '.';
            int drop_left = j > 0 && (i == n - 1 || down[i][j - 1] == '.');
            int drop_here = j == m - 1 && (i == n - 1 || down[i][j] == '.');
            int *next_list = lists[1 - now], next_size = 0;
            long long* next_sum = sums[1 - now];
            for (int s = 0; s < size; s++) {
                int label[8], d = 0;
                long long ways = sums[now][s];
                for (int c = 0; c < m; c++) {
                    label[c] = lists[now][s] >> (3 * c) & 7;
                    if (label[c] > d) d = label[c];
                }
                for (int x = 1; x <= d + 1; x++) {
                    if (left_sign != '.' && (x == label[j - 1]) != (left_sign == '=')) continue;
                    if (up_sign != '.' && (x == label[j]) != (up_sign == '=')) continue;
                    long long add = x <= d ? ways : ways * ((k - d + mod) % mod) % mod;
                    int name[9] = {0}, used = 0, to = 0;
                    for (int c = 0; c < m; c++) {
                        int y = c == j ? x : label[c];
                        if ((c == j - 1 && drop_left) || (c == j && drop_here)) y = 0;
                        if (y && !name[y]) name[y] = ++used;
                        to |= name[y] << (3 * c);
                    }
                    if (slot[to] < 0) {
                        slot[to] = next_size;
                        next_list[next_size] = to;
                        next_sum[next_size++] = 0;
                    }
                    next_sum[slot[to]] = (next_sum[slot[to]] + add) % mod;
                }
            }
            for (int s = 0; s < next_size; s++) slot[next_list[s]] = -1;
            size = next_size;
            now = 1 - now;
        }
    }
    long long total = 0;
    for (int s = 0; s < size; s++) total += sums[now][s];
    free(slot);
    return (int)(total % mod);
}

int main(void) {
    static char right[60][8], down[60][8];
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    if (m > 1)
        for (int i = 0; i < n; i++) scanf("%7s", right[i]);
    for (int i = 0; i < n - 1; i++) scanf("%7s", down[i]);
    printf("%d\n", planting_ways(n, m, k, right, down));
    return 0;
}
