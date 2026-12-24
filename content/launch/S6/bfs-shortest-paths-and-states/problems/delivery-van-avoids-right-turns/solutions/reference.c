#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* flat holds the r*c squares row by row. Return the fewest right turns, or -1. */
int fewest_right_turns(int r, int c, const char* flat) {
    int size = r * c, states = 4 * size, start = 0, end = 0;
    for (int u = 0; u < size; u++) {
        if (flat[u] == 'S') start = u;
        if (flat[u] == 'T') end = u;
    }
    const int dx[4] = {-1, 0, 1, 0}, dy[4] = {0, 1, 0, -1};
    const int turns[3] = {0, 3, 1}, prices[3] = {0, 0, 1};
    int* d = (int*)malloc(states * sizeof(int));
    int room = 4 * states + 8;
    int* line = (int*)malloc(2 * room * sizeof(int));
    for (int s = 0; s < states; s++) d[s] = 1000000000;
    int front = room, back = room;
    for (int h = 0; h < 4; h++) {
        d[start * 4 + h] = 0;
        line[back++] = start * 4 + h;
    }
    while (front < back) {
        int state = line[front++];
        int cell = state / 4, h = state % 4, i = cell / c, j = cell % c;
        for (int k = 0; k < 3; k++) {
            int nh = (h + turns[k]) % 4, x = i + dx[nh], y = j + dy[nh];
            if (x < 0 || x >= r || y < 0 || y >= c || flat[x * c + y] == '#') continue;
            int nxt = (x * c + y) * 4 + nh;
            if (d[state] + prices[k] < d[nxt]) {
                d[nxt] = d[state] + prices[k];
                if (prices[k]) line[back++] = nxt;
                else line[--front] = nxt;
            }
        }
    }
    int best = 1000000000;
    for (int h = 0; h < 4; h++)
        if (d[end * 4 + h] < best) best = d[end * 4 + h];
    free(d);
    free(line);
    return best < 1000000000 ? best : -1;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* flat = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", flat + i * c);
    printf("%d\n", fewest_right_turns(r, c, flat));
    free(flat);
    return 0;
}
