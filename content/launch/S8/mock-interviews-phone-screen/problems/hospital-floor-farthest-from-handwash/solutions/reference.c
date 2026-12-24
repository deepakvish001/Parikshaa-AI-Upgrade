#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid has r strings. Writes row, column and steps into answer. */
void farthest_spot(int r, int c, char** grid, int* answer) {
    int wide = c + 2;
    int total = wide * (r + 2);
    char* flat = (char*)malloc(total);
    int* dist = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    int size = 0;
    memset(flat, '#', total);
    for (int i = 0; i < r; i++) memcpy(flat + (i + 1) * wide + 1, grid[i], c);
    for (int p = 0; p < total; p++) {
        dist[p] = -1;
        if (flat[p] == 'H') {
            dist[p] = 0;
            queue[size++] = p;
        }
    }
    for (int head = 0; head < size; head++) {
        int p = queue[head];
        int next[4] = {p - 1, p + 1, p - wide, p + wide};
        for (int k = 0; k < 4; k++) {
            int q = next[k];
            if (flat[q] != '#' && dist[q] < 0) {
                dist[q] = dist[p] + 1;
                queue[size++] = q;
            }
        }
    }
    int worst = -1;
    answer[0] = answer[1] = answer[2] = 0;
    for (int p = 0; p < total; p++) {
        if (flat[p] != '.') continue;
        int value = dist[p] >= 0 ? dist[p] : total;
        if (value > worst) {
            worst = value;
            answer[0] = p / wide;
            answer[1] = p % wide;
            answer[2] = dist[p];
        }
    }
    free(flat);
    free(dist);
    free(queue);
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char** grid = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        grid[i] = (char*)malloc(c + 1);
        scanf("%s", grid[i]);
    }
    int answer[3];
    farthest_spot(r, c, grid, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    for (int i = 0; i < r; i++) free(grid[i]);
    free(grid);
    return 0;
}
