#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* roads[i] is the road of day i + 1. Writes the first day of each of the q questions into result. */
void meeting_days(int n, int m, int (*roads)[2], int q, int (*asks)[2], int* result) {
    const int never = 1000000000;
    static int par[30005], size[30005], linked[30005], flip[30005], odd[30005];
    for (int i = 0; i <= n; i++) {
        par[i] = i;
        size[i] = 1;
        linked[i] = never;
        odd[i] = never;
    }
    for (int day = 1; day <= m; day++) {
        int u = roads[day - 1][0], v = roads[day - 1][1];
        int cu = 0, cv = 0;
        while (par[u] != u) { cu ^= flip[u]; u = par[u]; }
        while (par[v] != v) { cv ^= flip[v]; v = par[v]; }
        if (u == v) {
            if (cu == cv && odd[u] == never) odd[u] = day;
            continue;
        }
        if (size[u] < size[v]) { int t = u; u = v; v = t; }
        par[v] = u;
        size[u] += size[v];
        linked[v] = day;
        flip[v] = cu ^ cv ^ 1;
        if (odd[v] != never && odd[u] == never) odd[u] = day;
    }
    for (int j = 0; j < q; j++) {
        int a = asks[j][0], b = asks[j][1];
        int ca = 0, cb = 0, joined = 0;
        while (a != b) {
            if (linked[a] < linked[b]) { joined = linked[a]; ca ^= flip[a]; a = par[a]; }
            else if (linked[b] < never) { joined = linked[b]; cb ^= flip[b]; b = par[b]; }
            else break;
        }
        if (a != b) result[j] = -1;
        else if (ca == cb) result[j] = joined;
        else {
            while (odd[a] == never && par[a] != a) { joined = linked[a]; a = par[a]; }
            result[j] = odd[a] == never ? -1 : (joined > odd[a] ? joined : odd[a]);
        }
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    static int roads[30005][2], asks[30005][2], result[30005];
    for (int i = 0; i < m; i++) scanf("%d %d", &roads[i][0], &roads[i][1]);
    for (int i = 0; i < q; i++) scanf("%d %d", &asks[i][0], &asks[i][1]);
    meeting_days(n, m, roads, q, asks, result);
    for (int i = 0; i < q; i++) printf("%d\n", result[i]);
    return 0;
}
