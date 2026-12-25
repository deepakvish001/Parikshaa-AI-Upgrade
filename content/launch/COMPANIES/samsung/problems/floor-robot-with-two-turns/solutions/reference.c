#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the row, column, direction letter and turns. */
void robot_report(int R, int C, char** grid, long long t, int* row, int* col, char* way, long long* total_turns) {
    char* flat = (char*)malloc(R * C);
    int cell = 0, face = 1, side = 0;
    for (int i = 0; i < R; i++)
        for (int j = 0; j < C; j++) {
            flat[i * C + j] = grid[i][j];
            if (grid[i][j] == 'S') cell = i * C + j;
        }
    int* seen = (int*)malloc(sizeof(int) * R * C * 8);
    int* states = (int*)malloc(sizeof(int) * (R * C * 8 + 1));
    long long* turns = (long long*)calloc(R * C * 8 + 2, sizeof(long long));
    for (int i = 0; i < R * C * 8; i++) seen[i] = -1;
    int now = 0, key = 0;
    const int dr[4] = {-1, 0, 1, 0}, dc[4] = {0, 1, 0, -1};
    while (1) {
        key = cell * 8 + face * 2 + side;
        if (now == t || seen[key] >= 0) break;
        seen[key] = now;
        states[now] = key;
        int nr = cell / C + dr[face], nc = cell % C + dc[face];
        long long made = turns[now];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C || flat[nr * C + nc] == '#') {
            face = (face + (side == 0 ? 1 : 3)) % 4;
            side ^= 1;
            made++;
        } else {
            cell = nr * C + nc;
            if (flat[cell] == '*') side ^= 1;
        }
        turns[++now] = made;
    }
    long long total = turns[now];
    if (now < t) {
        int first = seen[key], len = now - first;
        long long rounds = (t - first) / len, rest = (t - first) % len;
        total = turns[first + rest] + rounds * (turns[now] - turns[first]);
        key = states[first + rest];
    }
    cell = key / 8;
    *row = cell / C + 1;
    *col = cell % C + 1;
    *way = "NESW"[key % 8 / 2];
    *total_turns = total;
    free(flat);
    free(seen);
    free(states);
    free(turns);
}

int main(void) {
    int R, C;
    long long t;
    if (scanf("%d %d %lld", &R, &C, &t) != 3) return 0;
    char** grid = (char**)malloc(sizeof(char*) * R);
    for (int i = 0; i < R; i++) {
        grid[i] = (char*)malloc(C + 1);
        scanf("%s", grid[i]);
    }
    int row, col;
    char way;
    long long turns;
    robot_report(R, C, grid, t, &row, &col, &way, &turns);
    printf("%d %d %c %lld\n", row, col, way, turns);
    return 0;
}
