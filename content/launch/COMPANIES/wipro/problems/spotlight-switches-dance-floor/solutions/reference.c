#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* floor holds r strings of 0 and 1. Write lamps on, row and column into answer. */
void spot_walk(int r, int c, char** floor, int sr, int sc, const char* way, int t, int* answer) {
    char* lamp = (char*)malloc((size_t)r * c);
    int on = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            lamp[i * c + j] = floor[i][j] - '0';
            on += lamp[i * c + j];
        }
    int row = sr - 1, col = sc - 1;
    int down = way[0] == 'S' ? 1 : -1;
    int right = way[1] == 'E' ? 1 : -1;
    for (int move = 0; move < t; move++) {
        if (row + down < 0 || row + down >= r) down = -down;
        if (col + right < 0 || col + right >= c) right = -right;
        row += down;
        col += right;
        lamp[row * c + col] ^= 1;
        on += lamp[row * c + col] ? 1 : -1;
    }
    free(lamp);
    answer[0] = on;
    answer[1] = row + 1;
    answer[2] = col + 1;
}

int main(void) {
    int r, c, t, sr, sc;
    char way[3];
    if (scanf("%d %d %d %d %d %2s", &r, &c, &t, &sr, &sc, way) != 6) return 0;
    char** floor = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        floor[i] = (char*)malloc(c + 1);
        scanf("%s", floor[i]);
    }
    int answer[3];
    spot_walk(r, c, floor, sr, sc, way, t, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    for (int i = 0; i < r; i++) free(floor[i]);
    free(floor);
    return 0;
}
