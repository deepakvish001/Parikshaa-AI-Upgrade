#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[400005][26];
static int passing[2][400005];

long long best_crew_score(int n, char (*drivers)[11], int m, char (*conductors)[11]) {
    int used = 1;
    for (int side = 0; side < 2; side++) {
        int people = side == 0 ? n : m;
        for (int i = 0; i < people; i++) {
            int node = 0;
            for (const char* p = side == 0 ? drivers[i] : conductors[i]; *p; p++) {
                int c = *p - 'a';
                if (nxt[node][c] == 0) nxt[node][c] = used++;
                node = nxt[node][c];
                passing[side][node]++;
            }
        }
    }
    long long total = 0;
    for (int node = 1; node < used; node++) {
        int pairs = passing[1][node] / 2;
        total += passing[0][node] < pairs ? passing[0][node] : pairs;
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char (*drivers)[11] = malloc(n * sizeof *drivers);
    char (*conductors)[11] = malloc(m * sizeof *conductors);
    for (int i = 0; i < n; i++) scanf("%10s", drivers[i]);
    for (int i = 0; i < m; i++) scanf("%10s", conductors[i]);
    printf("%lld\n", best_crew_score(n, drivers, m, conductors));
    return 0;
}
