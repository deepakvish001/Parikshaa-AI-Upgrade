#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { TOP = 201 };
static int since[TOP][TOP], beside[TOP][2], known[TOP], met[TOP * TOP][2], todo[TOP];
static char waiting[TOP], seated[TOP];

static int spot(const int* circle, int x) {
    int i = 0;
    while (circle[i] != x) i++;
    return i;
}

/* friends[i] and partners[i] are pairs, members count from 1. Writes the circle. */
void seat_circle(int n, int m, int (*friends)[2], int q, int (*partners)[2], int* circle) {
    int need = n + q, never = n * n, meetings = 0, left = 0;
    for (int x = 1; x <= n; x++) {
        for (int y = 1; y <= n; y++) since[x][y] = never;
        waiting[x] = 1;
        todo[left++] = x;
    }
    for (int i = 0; i < m; i++) {
        int x = friends[i][0], y = friends[i][1];
        since[x][y] = since[y][x] = 0;
        known[x]++;
        known[y]++;
    }
    while (left > 0) {
        int x = todo[--left];
        waiting[x] = 0;
        for (int y = 1; y <= n; y++) {
            if (y == x || since[x][y] != never || known[x] + known[y] < need) continue;
            met[meetings][0] = x;
            met[meetings][1] = y;
            meetings++;
            since[x][y] = since[y][x] = meetings;
            for (int s = 0; s < 2; s++) {
                int z = met[meetings - 1][s];
                known[z]++;
                if (!waiting[z]) {
                    waiting[z] = 1;
                    todo[left++] = z;
                }
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int x = partners[i][0], y = partners[i][1];
        beside[x][beside[x][0] ? 1 : 0] = y;
        beside[y][beside[y][0] ? 1 : 0] = x;
    }
    int filled = 0;
    for (int start = 1; start <= n; start++) {
        int x = start;
        if (beside[x][1]) continue;
        while (x && !seated[x]) {
            seated[x] = 1;
            circle[filled++] = x;
            int after = 0;
            for (int s = 0; s < 2; s++) {
                int z = beside[x][s];
                if (z && !seated[z]) after = z;
            }
            x = after;
        }
    }
    if (q == 0) {
        char used[TOP] = {0};
        int degree[TOP] = {0}, now = 1;
        for (int i = 0; i < m; i++) {
            degree[friends[i][0]]++;
            degree[friends[i][1]]++;
        }
        for (int s = 0; s < n; s++) {
            circle[s] = now;
            used[now] = 1;
            int best = 0;
            for (int y = 1; y <= n; y++) {
                if (used[y]) continue;
                if (!best || (since[now][y] == 0) > (since[now][best] == 0) ||
                    ((since[now][y] == 0) == (since[now][best] == 0) && degree[y] < degree[best])) best = y;
            }
            now = best;
        }
        return;
    }
    int line[TOP];
    for (int t = meetings; t > 0; t--) {
        int v = met[t - 1][0], u = met[t - 1][1];
        int i = spot(circle, v);
        if (circle[(i + n - 1) % n] != u) {
            u = met[t - 1][0];
            v = met[t - 1][1];
            i = spot(circle, v);
        }
        if (circle[(i + n - 1) % n] != u) continue;
        for (int s = 0; s < n; s++) line[s] = circle[(i + s) % n];
        int j = 0;
        while (since[line[j]][u] >= t || since[line[j + 1]][v] >= t || beside[line[j]][0] == line[j + 1] ||
               beside[line[j]][1] == line[j + 1]) {
            j++;
        }
        for (int s = 0; s < n; s++) circle[s] = s <= j ? line[j - s] : line[s];
    }
}

int main(void) {
    static int friends[20000][2], partners[200][2], circle[201];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) {
        if (scanf("%d %d", &friends[i][0], &friends[i][1]) != 2) return 0;
    }
    for (int i = 0; i < q; i++) {
        if (scanf("%d %d", &partners[i][0], &partners[i][1]) != 2) return 0;
    }
    seat_circle(n, m, friends, q, partners, circle);
    for (int i = 0; i < n; i++) printf("%d ", circle[i]);
    printf("\n");
    return 0;
}
