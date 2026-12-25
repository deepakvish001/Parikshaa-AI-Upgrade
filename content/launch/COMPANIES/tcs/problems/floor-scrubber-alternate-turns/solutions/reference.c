#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* floor holds r strings of length c. Writes cleaned, row, column (from 1) into answer. */
void scrub(char** floor, int r, int c, int* answer) {
    int dy[4] = {0, 1, 0, -1}, dx[4] = {1, 0, -1, 0};
    int row = 0, col = 0, face = 0, side = 1, cleaned = 1;
    floor[0][0] = 'o';
    while (1) {
        int turns[3] = {0, side, 4 - side};
        int turn = -1, way = 0, y = 0, x = 0;
        for (int k = 0; k < 3; k++) {
            way = (face + turns[k]) % 4;
            y = row + dy[way];
            x = col + dx[way];
            if (y >= 0 && y < r && x >= 0 && x < c && floor[y][x] == '.') {
                turn = turns[k];
                break;
            }
        }
        if (turn < 0) break;
        if (turn) side = 4 - turn;
        row = y;
        col = x;
        face = way;
        cleaned++;
        floor[row][col] = 'o';
    }
    answer[0] = cleaned;
    answer[1] = row + 1;
    answer[2] = col + 1;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char** floor = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        floor[i] = (char*)malloc(c + 1);
        scanf("%s", floor[i]);
    }
    int answer[3];
    scrub(floor, r, c, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}
