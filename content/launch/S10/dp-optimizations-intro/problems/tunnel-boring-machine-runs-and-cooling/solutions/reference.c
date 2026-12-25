#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the profit of hour i (0-indexed). Runs last l..r hours; rest g after a run of at most m hours, else h. */
long long best_dig(int n, int l, int m, int r, int g, int h, const int* a) {
    static long long p[100001], free_at[100001], short_end[100001], long_end[100001];
    static int near[100001], far[100001];
    const long long low = -1000000000000000000LL;
    for (int i = 1; i <= n; i++) p[i] = p[i - 1] + a[i - 1];
    int nh = 0, nt = 0, fh = 0, ft = 0;
    long long answer = 0;
    for (int e = 1; e <= n; e++) {
        short_end[e] = low;
        long_end[e] = low;
        if (e > 1) {
            long long best = free_at[e - 1];
            if (e - 1 - g >= 1 && short_end[e - 1 - g] > best) best = short_end[e - 1 - g];
            if (e - 1 - h >= 1 && long_end[e - 1 - h] > best) best = long_end[e - 1 - h];
            free_at[e] = best;
        }
        int s = e - l + 1;
        if (s >= 1) {
            while (nt > nh && free_at[near[nt - 1]] - p[near[nt - 1] - 1] <= free_at[s] - p[s - 1]) nt--;
            near[nt++] = s;
        }
        while (nt > nh && near[nh] < e - m + 1) nh++;
        s = e - m;
        if (s >= 1) {
            while (ft > fh && free_at[far[ft - 1]] - p[far[ft - 1] - 1] <= free_at[s] - p[s - 1]) ft--;
            far[ft++] = s;
        }
        while (ft > fh && far[fh] < e - r + 1) fh++;
        if (nt > nh) short_end[e] = p[e] + free_at[near[nh]] - p[near[nh] - 1];
        if (ft > fh) long_end[e] = p[e] + free_at[far[fh]] - p[far[fh] - 1];
        if (short_end[e] > answer) answer = short_end[e];
        if (long_end[e] > answer) answer = long_end[e];
    }
    return answer;
}

int main(void) {
    int n, l, m, r, g, h;
    if (scanf("%d %d %d %d %d %d", &n, &l, &m, &r, &g, &h) != 6) return 0;
    static int a[100000];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_dig(n, l, m, r, g, h, a));
    return 0;
}
