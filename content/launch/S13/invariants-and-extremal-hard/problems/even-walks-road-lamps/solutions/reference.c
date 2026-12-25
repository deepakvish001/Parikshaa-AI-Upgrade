#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { N = 50005, M = 60005 };
static int link_to[N], first_end[N], after[2 * M], part[N], side[N], above[N], road[N], order[N], extra[N];
static char in_forest[M], odd_club[N], odd_part[N], rest[N];

static int top(int v) {
    while (link_to[v] != v) v = link_to[v] = link_to[link_to[v]];
    return v;
}

static void settle(int n, char* lamps) {
    memcpy(rest, odd_club, n + 1);
    for (int j = n - 1; j >= 0; j--) {
        int v = order[j];
        if (road[v] < 0) continue;
        lamps[road[v]] = '0' + rest[v];
        rest[above[v]] ^= rest[v];
    }
}

/* Road i joins us[i] and vs[i], clubs are 1..n. Writes the smallest string (with its end mark) to lamps. */
void smallest_lamps(int n, int m, const int* us, const int* vs, const char* s, char* lamps) {
    for (int v = 0; v <= n; v++) {
        link_to[v] = v;
        first_end[v] = -1;
        road[v] = -1;
    }
    for (int i = m - 1; i >= 0; i--) {
        int a = top(us[i]), b = top(vs[i]);
        if (a == b) continue;
        link_to[a] = b;
        in_forest[i] = 1;
        after[2 * i] = first_end[us[i]];
        first_end[us[i]] = 2 * i;
        after[2 * i + 1] = first_end[vs[i]];
        first_end[vs[i]] = 2 * i + 1;
    }
    int total = 0;
    for (int root = 1; root <= n; root++) {
        if (part[root]) continue;
        part[root] = root;
        int head = total;
        order[total++] = root;
        for (; head < total; head++) {
            int v = order[head];
            for (int e = first_end[v]; e >= 0; e = after[e]) {
                int i = e / 2, w = e % 2 == 0 ? vs[i] : us[i];
                if (part[w]) continue;
                part[w] = root;
                side[w] = 1 - side[v];
                above[w] = v;
                road[w] = i;
                order[total++] = w;
            }
        }
    }
    for (int i = 0; i < m; i++) {
        if (!in_forest[i] && side[us[i]] == side[vs[i]]) extra[part[us[i]]] = i;
        if (s[i] == '1') {
            odd_club[us[i]] ^= 1;
            odd_club[vs[i]] ^= 1;
            odd_part[part[us[i]]] ^= 1;
        }
    }
    memset(lamps, '0', m);
    lamps[m] = 0;
    settle(n, lamps);
    for (int i = 0; i < m; i++) if (lamps[i] == '1') odd_part[part[us[i]]] ^= 1;
    for (int root = 1; root <= n; root++) {
        if (!odd_part[root]) continue;
        int i = extra[root];
        lamps[i] = '1';
        odd_club[us[i]] ^= 1;
        odd_club[vs[i]] ^= 1;
    }
    settle(n, lamps);
}

int main(void) {
    int n, m;
    static int us[60005], vs[60005];
    static char s[60005], lamps[60005];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &us[i], &vs[i]);
    scanf("%60004s", s);
    smallest_lamps(n, m, us, vs, s, lamps);
    puts(lamps);
    return 0;
}
