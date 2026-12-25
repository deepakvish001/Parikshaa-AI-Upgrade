#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_steps(int R, int C, char** mall) {
    char* flat = (char*)malloc(R * C);
    int start = 0;
    for (int i = 0; i < R; i++)
        for (int j = 0; j < C; j++) {
            flat[i * C + j] = mall[i][j];
            if (mall[i][j] == 'S') start = (i * C + j) * 16;
        }
    int* dist = (int*)malloc(sizeof(int) * R * C * 16);
    int* queue = (int*)malloc(sizeof(int) * R * C * 16);
    for (int i = 0; i < R * C * 16; i++) dist[i] = -1;
    int tail = 0, result = -1;
    dist[start] = 0;
    queue[tail++] = start;
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    for (int head = 0; head < tail; head++) {
        int state = queue[head], cell = state / 16, mask = state % 16;
        if (flat[cell] == 'E') {
            result = dist[state];
            break;
        }
        for (int d = 0; d < 4; d++) {
            int y = cell / C + dr[d], x = cell % C + dc[d];
            if (y < 0 || y >= R || x < 0 || x >= C) continue;
            char ch = flat[y * C + x];
            if (ch == '#' || (ch >= 'A' && ch <= 'D' && !(mask >> (ch - 'A') & 1))) continue;
            int after = mask;
            if (ch >= 'a' && ch <= 'd') after ^= 1 << (ch - 'a');
            int nxt = (y * C + x) * 16 + after;
            if (dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;
                queue[tail++] = nxt;
            }
        }
    }
    free(flat);
    free(dist);
    free(queue);
    return result;
}

int main(void) {
    int R, C;
    if (scanf("%d %d", &R, &C) != 2) return 0;
    char** mall = (char**)malloc(sizeof(char*) * R);
    for (int i = 0; i < R; i++) {
        mall[i] = (char*)malloc(C + 1);
        scanf("%s", mall[i]);
    }
    printf("%d\n", fewest_steps(R, C, mall));
    return 0;
}
