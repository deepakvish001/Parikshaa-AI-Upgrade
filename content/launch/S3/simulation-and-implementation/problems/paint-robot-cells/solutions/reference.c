#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n, m;
static char grid[500][502];
static char cmds[500005];

static int can_enter(int nr, int nc) {
    if (nr < 0 || nr >= n || nc < 0 || nc >= m) return 0; /* edge first */
    return grid[nr][nc] == '.';
}

int main(void) {
    int r, c;
    if (scanf("%d %d %d %d", &n, &m, &r, &c) != 4) return 0;
    r--, c--;
    for (int i = 0; i < n; i++)
        if (scanf("%501s", grid[i]) != 1) return 0;
    if (scanf("%500004s", cmds) != 1) return 0;
    char *painted = calloc((size_t)n * m, 1);
    painted[(size_t)r * m + c] = 1;
    long count = 1;
    for (size_t k = 0; cmds[k]; k++) {
        int nr = r, nc = c;
        if (cmds[k] == 'U') nr--;
        else if (cmds[k] == 'D') nr++;
        else if (cmds[k] == 'L') nc--;
        else nc++;
        if (can_enter(nr, nc)) {
            r = nr;
            c = nc;
            if (!painted[(size_t)r * m + c]) {
                painted[(size_t)r * m + c] = 1;
                count++;
            }
        }
    }
    printf("%ld\n%d %d\n", count, r + 1, c + 1);
    free(painted);
    return 0;
}
