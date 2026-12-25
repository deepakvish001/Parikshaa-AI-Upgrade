#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int eu[3000], ev[3000], color[3000], cnt[3000], at[400][3000], path[3000];

int walk(int x, int c, int d) {
    int len = 0;
    while (at[x][c] >= 0) {
        int i = at[x][c], t = c;
        path[len++] = i;
        x = eu[i] + ev[i] - x;
        c = d;
        d = t;
    }
    return len;
}

void flip(int len, int c, int d) {
    for (int t = 0; t < len; t++) {
        int i = path[t];
        at[eu[i]][color[i]] = at[ev[i]][color[i]] = -1;
    }
    for (int t = 0; t < len; t++) {
        int i = path[t];
        cnt[color[i]]--;
        color[i] = c + d - color[i];
        cnt[color[i]]++;
        at[eu[i]][color[i]] = at[ev[i]][color[i]] = i;
    }
}

/* Rehearsal i needs actor x[i] and director y[i]. Write its day into day[i] and return the number of days. */
int plan_rehearsals(int a, int b, int e, int k, const int* x, const int* y, int* day) {
    static int deg[400];
    int days = (e + k - 1) / k;
    for (int i = 0; i < e; i++) {
        eu[i] = x[i] - 1;
        ev[i] = a + y[i] - 1;
        if (++deg[eu[i]] > days) days = deg[eu[i]];
        if (++deg[ev[i]] > days) days = deg[ev[i]];
    }
    memset(at, -1, sizeof at);
    for (int i = 0; i < e; i++) {
        int u = eu[i], v = ev[i], pick = -1;
        for (int c = 0; c < days && pick < 0; c++)
            if (at[u][c] < 0 && at[v][c] < 0) pick = c;
        if (pick < 0) {
            int other = 0;
            pick = 0;
            while (at[u][pick] >= 0) pick++;
            while (at[v][other] >= 0) other++;
            flip(walk(v, pick, other), pick, other);
        }
        color[i] = pick;
        at[u][pick] = at[v][pick] = i;
        cnt[pick]++;
    }
    while (1) {
        int big = 0, small = 0;
        for (int c = 1; c < days; c++) {
            if (cnt[c] > cnt[big]) big = c;
            if (cnt[c] < cnt[small]) small = c;
        }
        if (cnt[big] <= k) break;
        for (int s = 0; s < a + b; s++) {
            if (at[s][big] < 0 || at[s][small] >= 0) continue;
            int len = walk(s, big, small);
            if (len % 2) {
                flip(len, big, small);
                break;
            }
        }
    }
    for (int i = 0; i < e; i++) day[i] = color[i] + 1;
    return days;
}

int main(void) {
    static int x[3000], y[3000], day[3000];
    int a, b, e, k;
    if (scanf("%d %d %d %d", &a, &b, &e, &k) != 4) return 0;
    for (int i = 0; i < e; i++)
        if (scanf("%d %d", &x[i], &y[i]) != 2) return 0;
    printf("%d\n", plan_rehearsals(a, b, e, k, x, y, day));
    for (int i = 0; i < e; i++) printf("%d%c", day[i], i + 1 < e ? ' ' : '\n');
    return 0;
}
