#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL
static int number_of[1 << 14];
static int state_mask[2000];
static int move_to[2000][15], move_extra[2000][15];
static long long now_lists[2000][101], after_lists[2000][101];

/* Return the number of lists with exactly d extra brews, modulo P. */
long long extra_brews(int k, int c, int n, int d) {
    /* state: places h[0] < ... < h[c-1], kept as a set of bits; a cheapest set has at least i + 1 kinds among the first h[i] */
    int states = 1;
    memset(number_of, -1, sizeof number_of);
    state_mask[0] = (1 << c) - 1;
    number_of[state_mask[0]] = 0;
    for (int s = 0; s < states; s++) {
        int h[15], size = 0;
        for (int x = 1; x <= k; x++) if (state_mask[s] >> (x - 1) & 1) h[size++] = x;
        for (int j = 1; j <= k; j++) {
            int to = 1;
            if (j > h[c - 1]) {
                for (int t = 1; t < c; t++) to |= 1 << h[t];
            } else {
                int i = 0;
                while (h[i] < j) to |= 1 << h[i++];
                for (int t = i + 1; t < c; t++) to |= 1 << (h[t] - 1);
            }
            if (number_of[to] < 0) {
                number_of[to] = states;
                state_mask[states++] = to;
            }
            move_to[s][j] = number_of[to];
            move_extra[s][j] = j > c && j <= h[c - 1];
        }
    }
    memset(now_lists, 0, sizeof now_lists);
    now_lists[0][0] = 1;
    for (int guest = 0; guest < n; guest++) {
        for (int s = 0; s < states; s++) memset(after_lists[s], 0, sizeof after_lists[s]);
        for (int s = 0; s < states; s++) {
            for (int j = 1; j <= k; j++) {
                int times = 1;
                while (j < k && move_to[s][j + 1] == move_to[s][j] && move_extra[s][j + 1] == move_extra[s][j]) {
                    times++;
                    j++;
                }
                int extra = move_extra[s][j];
                long long* to = after_lists[move_to[s][j]];
                for (int e = 0; e + extra <= d && e <= guest; e++) to[e + extra] += now_lists[s][e] * times;
            }
        }
        for (int s = 0; s < states; s++) for (int e = 0; e <= d; e++) now_lists[s][e] = after_lists[s][e] % P;
    }
    long long answer = 0;
    for (int s = 0; s < states; s++) answer += now_lists[s][d];
    return answer % P;
}

int main(void) {
    int k, c, n, d;
    if (scanf("%d %d %d %d", &k, &c, &n, &d) != 4) return 0;
    printf("%lld\n", extra_brews(k, c, n, d));
    return 0;
}
