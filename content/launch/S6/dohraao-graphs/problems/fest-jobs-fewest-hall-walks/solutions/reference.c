#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[30000], nxt[30000], to[30000], waits[30000], left_count[30000];
static int ready[3][30000];

int fewest_walks(int n, const int* hall, int m, const int* ra, const int* rb) {
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = ra[i] - 1;
        to[i] = rb[i] - 1;
        nxt[i] = head[a];
        head[a] = i;
        waits[rb[i] - 1]++;
    }
    int best = -1;
    for (int first = 1; first <= 2; first++) {
        int size[3] = {0, 0, 0};
        for (int i = 0; i < n; i++) {
            left_count[i] = waits[i];
            if (left_count[i] == 0) ready[hall[i]][size[hall[i]]++] = i;
        }
        int at = first, walks = 0, done = 0;
        while (size[1] + size[2] > 0) {
            if (size[at] == 0) {
                at = 3 - at;
                walks++;
            }
            int u = ready[at][--size[at]];
            done++;
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                int v = to[e];
                if (--left_count[v] == 0) ready[hall[v]][size[hall[v]]++] = v;
            }
        }
        if (done == n && (best < 0 || walks < best)) best = walks;
    }
    return best;
}

int main(void) {
    static int hall[30000], ra[30000], rb[30000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &hall[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &ra[i], &rb[i]);
    printf("%d\n", fewest_walks(n, hall, m, ra, rb));
    return 0;
}
