#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void best_glows(int n, int m, const int (*pipes)[3], int q, const int (*tours)[3], int* result) {
    int total = 2 * n + 2;
    int* head = (int*)malloc(total * sizeof(int));
    int* next = (int*)malloc((4 * m + 1) * sizeof(int));
    int* to = (int*)malloc((4 * m + 1) * sizeof(int));
    int* dye = (int*)malloc((4 * m + 1) * sizeof(int));
    int count = 0;
    for (int v = 0; v < total; v++) head[v] = -1;
    for (int i = 0; i < m; i++) {
        int u = pipes[i][0], v = pipes[i][1];
        int from[4] = {2 * u, 2 * v + 1, 2 * u + 1, 2 * v};
        int into[4] = {2 * v + 1, 2 * u, 2 * v, 2 * u + 1};
        for (int k = 0; k < 4; k++) {
            to[count] = into[k];
            dye[count] = pipes[i][2];
            next[count] = head[from[k]];
            head[from[k]] = count++;
        }
    }
    int* part = (int*)malloc(total * sizeof(int));
    int* value = (int*)calloc(total, sizeof(int));
    int* stack = (int*)malloc(total * sizeof(int));
    int (*bases)[30] = calloc(total, sizeof(*bases));
    int parts = 0;
    for (int v = 0; v < total; v++) part[v] = -1;
    for (int start = 2; start < total; start++) {
        if (part[start] >= 0) continue;
        int size = 0;
        part[start] = parts;
        stack[size++] = start;
        while (size > 0) {
            int x = stack[--size];
            for (int i = head[x]; i >= 0; i = next[i]) {
                int y = to[i];
                if (part[y] < 0) {
                    part[y] = parts;
                    value[y] = value[x] ^ dye[i];
                    stack[size++] = y;
                } else {
                    int loop = value[x] ^ value[y] ^ dye[i];
                    for (int bit = 29; bit >= 0 && loop; bit--) {
                        if (!((loop >> bit) & 1)) continue;
                        if (!bases[parts][bit]) {
                            bases[parts][bit] = loop;
                            break;
                        }
                        loop ^= bases[parts][bit];
                    }
                }
            }
        }
        parts++;
    }
    for (int i = 0; i < q; i++) {
        int s = 2 * tours[i][0], e = 2 * tours[i][1] + tours[i][2], best = -1;
        if (part[s] == part[e]) {
            best = value[s] ^ value[e];
            for (int bit = 29; bit >= 0; bit--)
                if ((best ^ bases[part[s]][bit]) > best) best ^= bases[part[s]][bit];
        }
        result[i] = best;
    }
    free(head);
    free(next);
    free(to);
    free(dye);
    free(part);
    free(value);
    free(stack);
    free(bases);
}

static int all_pipes[20005][3];
static int all_tours[20005][3];
static int answers[20005];

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &all_pipes[i][0], &all_pipes[i][1], &all_pipes[i][2]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &all_tours[i][0], &all_tours[i][1], &all_tours[i][2]);
    best_glows(n, m, (const int (*)[3])all_pipes, q, (const int (*)[3])all_tours, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
