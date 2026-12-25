#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ground holds r rows of c characters. Returns the dancers and writes the last minute. */
int dance_floor(int r, int c, char** ground, int* last) {
    int w = c + 2, size = w * (r + 2), tail = 0;
    int* need = (int*)calloc(size, sizeof(int));
    int* minute = (int*)calloc(size, sizeof(int));
    int* seen = (int*)calloc(size, sizeof(int));
    int* order = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            char x = ground[i][j];
            int u = (i + 1) * w + j + 1;
            if (x == 'D') order[tail++] = u;
            else if (x != '.') need[u] = x - '0';
        }
    for (int head = 0; head < tail; head++) {
        int u = order[head];
        int next[4] = {u - w, u - 1, u + 1, u + w};
        for (int d = 0; d < 4; d++) {
            int v = next[d];
            if (need[v] && ++seen[v] == need[v]) {
                minute[v] = minute[u] + 1;
                order[tail++] = v;
            }
        }
    }
    *last = tail ? minute[order[tail - 1]] : 0;
    free(need);
    free(minute);
    free(seen);
    free(order);
    return tail;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char** ground = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        ground[i] = (char*)malloc(c + 1);
        scanf("%s", ground[i]);
    }
    int last;
    int dancers = dance_floor(r, c, ground, &last);
    printf("%d %d\n", dancers, last);
    for (int i = 0; i < r; i++) free(ground[i]);
    free(ground);
    return 0;
}
