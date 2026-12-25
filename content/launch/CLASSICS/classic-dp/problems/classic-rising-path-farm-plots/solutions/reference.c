#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int walk(int r, int c, const int* g, int* memo, int at) {
    if (memo[at]) return memo[at];
    int x = at / c, y = at % c, best = 1;
    int next[4] = {x > 0 ? at - c : -1, x + 1 < r ? at + c : -1, y > 0 ? at - 1 : -1, y + 1 < c ? at + 1 : -1};
    for (int k = 0; k < 4; k++) {
        if (next[k] >= 0 && g[next[k]] > g[at]) {
            int now = 1 + walk(r, c, g, memo, next[k]);
            if (now > best) best = now;
        }
    }
    memo[at] = best;
    return best;
}

/* grid holds r rows of c heights, row after row. Return the largest number of plots in one walk. */
int longest_climb(int r, int c, const int* grid) {
    int* memo = (int*)calloc(r * c, sizeof(int));
    int answer = 0;
    for (int at = 0; at < r * c; at++) {
        int now = walk(r, c, grid, memo, at);
        if (now > answer) answer = now;
    }
    free(memo);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int* grid = (int*)malloc(r * c * sizeof(int));
    for (int i = 0; i < r * c; i++) scanf("%d", &grid[i]);
    printf("%d\n", longest_climb(r, c, grid));
    free(grid);
    return 0;
}
