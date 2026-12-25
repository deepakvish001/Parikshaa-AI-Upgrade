#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int slot[1 << 20], lists[2][5000], next_size, *next_list;
static long long sums[2][5000], *next_sum;

static void keep(int to, long long profit, int here, long long cell) {
    int down = to & ((here ? 16 << here : 4) - 1), sides = 0;
    for (down = (down | down >> 1) & 0x55555; down > 0; down >>= 2) sides += down & 1;
    if (sides % 2 == 1) profit += cell;
    if (slot[to] < 0) {
        slot[to] = next_size;
        next_list[next_size] = to;
        next_sum[next_size++] = profit;
    } else if (profit > next_sum[slot[to]]) {
        next_sum[slot[to]] = profit;
    }
}

/* Returns the largest profit. */
long long best_loop(int n, int m, long long w, long long value[][8]) {
    /* two bits for each open end on the border: 0 none, 1 left end of a piece, 2 right end */
    memset(slot, -1, sizeof slot);
    int size = 1, now = 0;
    lists[0][0] = 0;
    sums[0][0] = 0;
    long long answer = -4000000000000000000LL;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            int here = 2 * j, there = here + 2;
            long long cell = i < n && j < m ? value[i][j] : 0;
            next_list = lists[1 - now];
            next_sum = sums[1 - now];
            next_size = 0;
            for (int s = 0; s < size; s++) {
                int state = lists[now][s], left = state >> here & 3, up = state >> there & 3;
                int rest = state & ~(15 << here);
                long long profit = sums[now][s];
                if (!left && !up) {
                    keep(rest, profit, here, cell);
                    if (i < n && j < m) keep(rest | 1 << here | 2 << there, profit - 2 * w, here, cell);
                } else if (!left || !up) {
                    if (i < n) keep(rest | (left | up) << here, profit - w, here, cell);
                    if (j < m) keep(rest | (left | up) << there, profit - w, here, cell);
                } else if (left == 1 && up == 2) {
                    if (rest == 0 && profit > answer) answer = profit;
                } else if (left == 2 && up == 1) {
                    keep(rest, profit, here, cell);
                } else {
                    /* two left ends or two right ends: the partner of the inner one changes its side */
                    int turn = left == 1 ? 2 : -2, at = left == 1 ? there : here, open = 1;
                    while (open > 0) {
                        at += turn;
                        int end = rest >> at & 3;
                        if (end) open += end == left ? 1 : -1;
                    }
                    keep(rest ^ 3 << at, profit, here, cell);
                }
            }
            for (int s = 0; s < next_size; s++) slot[next_list[s]] = -1;
            size = next_size;
            now = 1 - now;
        }
        for (int s = 0; s < size; s++) lists[now][s] <<= 2;
    }
    return answer;
}

int main(void) {
    static long long value[20][8];
    int n, m;
    long long w;
    if (scanf("%d %d %lld", &n, &m, &w) != 3) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%lld", &value[i][j]);
    printf("%lld\n", best_loop(n, m, w, value));
    return 0;
}
