#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int res_[110][110], level_[110], at_[110], nodes_;

static void reach_(int s) {
    int q[110], size = 1;
    for (int i = 0; i < nodes_; i++) level_[i] = -1;
    level_[s] = 0;
    q[0] = s;
    for (int h = 0; h < size; h++)
        for (int v = 0; v < nodes_; v++)
            if (res_[q[h]][v] > 0 && level_[v] < 0) {
                level_[v] = level_[q[h]] + 1;
                q[size++] = v;
            }
}

static int push_(int u, int t, int limit) {
    if (u == t) return limit;
    for (; at_[u] < nodes_; at_[u]++) {
        int v = at_[u];
        if (res_[u][v] > 0 && level_[v] == level_[u] + 1) {
            int got = push_(v, t, limit < res_[u][v] ? limit : res_[u][v]);
            if (got) {
                res_[u][v] -= got;
                res_[v][u] += got;
                return got;
            }
        }
    }
    return 0;
}

static void solve_(const int* dancers, int count, const int* all, int total, const int* minutes, char (*can)[51], int* p, int* q) {
    if (count == 0) return;
    int slots[50], used = 0, have = 0;
    for (int b = 0; b < total; b++)
        for (int a = 0; a < count; a++)
            if (can[dancers[a]][all[b]] == '1') {
                slots[used++] = all[b];
                have += minutes[all[b]];
                break;
            }
    if (have == 0) return;
    nodes_ = count + used + 2;
    int s = 0, t = nodes_ - 1;
    memset(res_, 0, sizeof res_);
    for (int a = 0; a < count; a++) {
        res_[s][1 + a] = have;
        for (int b = 0; b < used; b++)
            if (can[dancers[a]][slots[b]] == '1') res_[1 + a][1 + count + b] = 1000000000;
    }
    for (int b = 0; b < used; b++) res_[1 + count + b][t] = minutes[slots[b]] * count;
    int flow = 0;
    while (1) {
        reach_(s);
        if (level_[t] < 0) break;
        memset(at_, 0, sizeof at_);
        int got;
        while ((got = push_(s, t, 1000000000)) > 0) flow += got;
    }
    if (flow == have * count) {
        int x = have, y = count;
        while (y > 0) {
            int z = x % y;
            x = y;
            y = z;
        }
        for (int a = 0; a < count; a++) p[dancers[a]] = have / x, q[dancers[a]] = count / x;
        return;
    }
    int poor[50], rest[50], np = 0, nr = 0, taken[50], others[50], nt = 0, no = 0;
    for (int a = 0; a < count; a++) {
        if (level_[1 + a] >= 0) poor[np++] = dancers[a];
        else rest[nr++] = dancers[a];
    }
    for (int b = 0; b < used; b++) {
        int mine = 0;
        for (int a = 0; a < np; a++) mine = mine || can[poor[a]][slots[b]] == '1';
        if (mine) taken[nt++] = slots[b];
        else others[no++] = slots[b];
    }
    solve_(poor, np, taken, nt, minutes, can, p, q);
    solve_(rest, nr, others, no, minutes, can, p, q);
}
/* Writes the share of dancer i as p[i] / q[i] in lowest terms. */
void fair_shares(int k, int m, const int* minutes, char (*can)[51], int* p, int* q) {
    int dancers[50], slots[50];
    for (int i = 0; i < k; i++) dancers[i] = i, p[i] = 0, q[i] = 1;
    for (int j = 0; j < m; j++) slots[j] = j;
    solve_(dancers, k, slots, m, minutes, can, p, q);
}

int main(void) {
    int k, m, minutes[50], p[50], q[50];
    static char can[50][51];
    if (scanf("%d %d", &k, &m) != 2) return 0;
    for (int j = 0; j < m; j++) scanf("%d", &minutes[j]);
    for (int i = 0; i < k; i++) scanf("%50s", can[i]);
    fair_shares(k, m, minutes, can, p, q);
    for (int i = 0; i < k; i++) printf("%d %d\n", p[i], q[i]);
    return 0;
}
