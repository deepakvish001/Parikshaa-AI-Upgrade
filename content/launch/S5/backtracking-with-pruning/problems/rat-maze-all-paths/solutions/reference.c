#include <stdio.h>

/* The four moves in dictionary order of their letters: D < L < R < U. */
static const int DR[4] = {1, 0, 0, -1};
static const int DC[4] = {0, -1, 1, 0};
static const char LETTER[4] = {'D', 'L', 'R', 'U'};

int n, count = 0;
char grid[7][8];
int visited[7][7];
char path[64];
static char outbuf[1 << 20];

/* The rat stands on (r, c) after len moves stored in path. Print every way to reach (n - 1, n - 1). */
void find_paths(int r, int c, int len) {
    if (r == n - 1 && c == n - 1) {
        path[len] = '\0';
        puts(path);
        count++;
        return;
    }
    for (int k = 0; k < 4; k++) {
        int nr = r + DR[k], nc = c + DC[k];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == '1' && !visited[nr][nc]) {
            visited[nr][nc] = 1;
            path[len] = LETTER[k];
            find_paths(nr, nc, len + 1);
            visited[nr][nc] = 0;
        }
    }
}

int main(void) {
    setvbuf(stdout, outbuf, _IOFBF, sizeof outbuf);
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 0; r < n; r++)
        if (scanf("%7s", grid[r]) != 1) return 0;
    if (grid[0][0] == '1') {
        visited[0][0] = 1;
        find_paths(0, 0, 0);
    }
    printf("%d\n", count);
    return 0;
}
