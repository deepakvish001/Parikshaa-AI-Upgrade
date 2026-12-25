#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int best;
static int used[5][5];

static void swim(int rows, int cols, char reef[][8], int i, int j, int left, int got) {
    got += reef[i][j] - '0';
    if (i == rows - 1 && j == cols - 1) {
        if (got > best) best = got;
        return;
    }
    used[i][j] = 1;
    const int di[4] = {0, 1, 0, -1}, dj[4] = {1, 0, -1, 0};
    for (int d = 0; d < 4; d++) {
        int a = i + di[d], b = j + dj[d];
        if (a < 0 || a >= rows || b < 0 || b >= cols || used[a][b] || reef[a][b] == '#') continue;
        if (rows - 1 - a + cols - 1 - b <= left - 1) swim(rows, cols, reef, a, b, left - 1, got);
    }
    used[i][j] = 0;
}

/* reef holds the rows. Returns the most pearls, or -1. */
int most_pearls(int rows, int cols, char reef[][8], int t) {
    best = -1;
    if (rows - 1 + cols - 1 <= t) swim(rows, cols, reef, 0, 0, t, 0);
    return best;
}

int main(void) {
    int r, c, t;
    char reef[5][8];
    if (scanf("%d %d %d", &r, &c, &t) != 3) return 0;
    for (int i = 0; i < r; i++) scanf("%7s", reef[i]);
    printf("%d\n", most_pearls(r, c, reef, t));
    return 0;
}
