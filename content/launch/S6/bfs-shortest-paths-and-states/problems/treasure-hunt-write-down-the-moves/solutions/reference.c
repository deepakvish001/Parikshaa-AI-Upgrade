#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* flat holds the r*c squares row by row. Write the moves, or "-1", into out. */
void treasure_moves(int r, int c, const char* flat, char* out) {
    int size = r * c, start = 0, end = 0;
    for (int u = 0; u < size; u++) {
        if (flat[u] == 'S') start = u;
        if (flat[u] == 'T') end = u;
    }
    int* d = (int*)malloc(size * sizeof(int));
    int* queue = (int*)malloc(size * sizeof(int));
    for (int u = 0; u < size; u++) d[u] = -1;
    d[end] = 0;
    queue[0] = end;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int u = queue[head], i = u / c, j = u % c;
        int to[4] = {i + 1 < r ? u + c : -1, i > 0 ? u - c : -1, j + 1 < c ? u + 1 : -1, j > 0 ? u - 1 : -1};
        for (int k = 0; k < 4; k++) {
            int v = to[k];
            if (v >= 0 && d[v] < 0 && flat[v] != '#') {
                d[v] = d[u] + 1;
                queue[tail++] = v;
            }
        }
    }
    if (d[start] < 0) {
        strcpy(out, "-1");
    } else {
        int at = start, length = 0;
        while (at != end) {
            int i = at / c, j = at % c;
            int to[4] = {i + 1 < r ? at + c : -1, j > 0 ? at - 1 : -1, j + 1 < c ? at + 1 : -1, i > 0 ? at - c : -1};
            for (int k = 0; k < 4; k++) {
                int v = to[k];
                if (v >= 0 && d[v] == d[at] - 1) {
                    out[length++] = "DLRU"[k];
                    at = v;
                    break;
                }
            }
        }
        out[length] = 0;
    }
    free(d);
    free(queue);
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* flat = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", flat + i * c);
    char* out = (char*)malloc(r * c + 3);
    treasure_moves(r, c, flat, out);
    printf("%s\n", out);
    free(flat);
    free(out);
    return 0;
}
