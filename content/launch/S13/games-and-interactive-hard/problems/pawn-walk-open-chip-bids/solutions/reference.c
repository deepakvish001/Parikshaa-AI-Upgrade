#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrow i goes from a[i] to b[i]. Write the n answers to answer[0..n-1]. */
void fewest_chips(int n, int m, int t, const int* a, const int* b, int* answer) {
    static int out_start[2005], in_start[2005], out_list[6005], in_list[6005];
    static int need[2005], told[2005], low[2005], high[2005], at_high[2005], waiting[2005], line[2005];
    for (int i = 0; i < m; i++) {
        out_start[a[i] + 1]++;
        in_start[b[i] + 1]++;
    }
    for (int v = 1; v <= n + 1; v++) {
        out_start[v] += out_start[v - 1];
        in_start[v] += in_start[v - 1];
    }
    static int out_used[2005], in_used[2005];
    for (int i = 0; i < m; i++) {
        out_list[out_start[a[i]] + out_used[a[i]]++] = b[i];
        in_list[in_start[b[i]] + in_used[b[i]]++] = a[i];
    }
    for (int v = 1; v <= n; v++) {
        need[v] = told[v] = low[v] = high[v] = t + 1;
        at_high[v] = out_used[v];
    }
    need[n] = 0;
    /* a ring: every square is in it at most once */
    int size = n + 1, head = 0, tail = 1;
    line[0] = n;
    while (head != tail) {
        int to = line[head];
        head = (head + 1) % size;
        waiting[to] = 0;
        int old = told[to];
        told[to] = need[to];
        for (int i = in_start[to]; i < in_start[to + 1]; i++) {
            int square = in_list[i];
            if (square == n) continue;
            if (told[to] < low[square]) low[square] = told[to];
            if (old == high[square] && --at_high[square] == 0) {
                high[square] = 0;
                for (int j = out_start[square]; j < out_start[square + 1]; j++) {
                    int other = told[out_list[j]];
                    if (other > high[square]) {
                        high[square] = other;
                        at_high[square] = 0;
                    }
                    if (other == high[square]) at_high[square]++;
                }
            }
            int chips = (low[square] + high[square]) / 2;
            if (chips < need[square]) {
                need[square] = chips;
                if (!waiting[square]) {
                    waiting[square] = 1;
                    line[tail] = square;
                    tail = (tail + 1) % size;
                }
            }
        }
    }
    for (int v = 1; v <= n; v++) answer[v - 1] = need[v] <= t ? need[v] : -1;
}

int main(void) {
    static int a[6005], b[6005], answer[2005];
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &a[i], &b[i]) != 2) return 0;
    fewest_chips(n, m, t, a, b, answer);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", answer[i]);
    printf("\n");
    return 0;
}
