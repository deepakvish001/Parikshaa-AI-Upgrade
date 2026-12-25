#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { TOP = 10000 };
/* rivals[i][0 .. games[i] - 1] and shirts[i][0 .. owns[i] - 1], members count from 0 */
static int rivals[TOP][8], games[TOP], shirts[TOP][10], owns[TOP], wear[TOP];
static int order[TOP];
static char seen[TOP];

static int has(const int* list, int size, int x) {
    for (int i = 0; i < size; i++) {
        if (list[i] == x) return 1;
    }
    return 0;
}

/* everybody linked to root without a and b, near ones first */
static int reach(int n, int root, int a, int b) {
    memset(seen, 0, sizeof seen);
    if (a >= 0) seen[a] = 1;
    if (b >= 0) seen[b] = 1;
    seen[root] = 1;
    int size = 1;
    order[0] = root;
    for (int i = 0; i < size && size < n; i++) {
        int v = order[i];
        for (int j = 0; j < games[v]; j++) {
            int w = rivals[v][j];
            if (!seen[w]) {
                seen[w] = 1;
                order[size++] = w;
            }
        }
    }
    return size;
}

static void dress(int v) {
    for (int i = 0; i < owns[v]; i++) {
        int used = 0;
        for (int j = 0; j < games[v]; j++) used |= wear[rivals[v][j]] == shirts[v][i];
        if (!used) {
            wear[v] = shirts[v][i];
            return;
        }
    }
}

static int inward(int size) {
    for (int i = size - 1; i >= 0; i--) dress(order[i]);
    return 1;
}

/* Fills wear and returns 1, or returns 0 if there is no way. */
int pick_shirts(int n) {
    for (int v = 0; v < n; v++) {
        if (owns[v] > games[v]) return inward(reach(n, v, -1, -1));
    }
    for (int u = 0; u < n; u++) {
        for (int j = 0; j < games[u]; j++) {
            int v = rivals[u][j];
            for (int i = 0; i < owns[u]; i++) {
                if (has(shirts[v], owns[v], shirts[u][i])) continue;
                wear[u] = shirts[u][i];
                return inward(reach(n, v, u, -1));
            }
        }
    }

    /* all sets are the same, and everybody has the same number of rivals */
    int size = games[0], same = shirts[0][0];
    if (size == n - 1) return 0;
    if (size == 2) {
        if (n % 2 == 1) return 0;
        reach(n, 0, -1, -1);
        for (int i = 0; i < n; i++) dress(order[i]);
        return 1;
    }
    int root = -1, far = -1;
    for (int j = 0; j < size; j++) {
        int r = rivals[0][j];
        for (int i = 0; i < size; i++) {
            int u = rivals[r][i];
            if (u != 0 && !has(rivals[0], size, u)) {
                root = r;
                far = u;
            }
        }
    }
    if (reach(n, root, 0, far) == n - 2) {
        wear[0] = wear[far] = same;
        return inward(n - 2);
    }
    for (int i = 0; i < size; i++) {
        for (int j = i + 1; j < size; j++) {
            int y = rivals[0][i], z = rivals[0][j];
            if (has(rivals[y], size, z)) continue;
            if (reach(n, 0, y, z) == n - 2) {
                wear[y] = wear[z] = same;
                return inward(n - 2);
            }
        }
    }
    return 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 0;
        x--;
        y--;
        rivals[x][games[x]++] = y;
        rivals[y][games[y]++] = x;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &owns[i]) != 1) return 0;
        for (int j = 0; j < owns[i]; j++) {
            if (scanf("%d", &shirts[i][j]) != 1) return 0;
        }
    }
    if (pick_shirts(n)) {
        for (int i = 0; i < n; i++) printf("%d ", wear[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    return 0;
}
