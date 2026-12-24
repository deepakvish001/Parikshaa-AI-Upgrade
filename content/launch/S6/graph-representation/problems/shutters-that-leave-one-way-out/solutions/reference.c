#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* action i flips the shutter between a[i] and b[i]. Write q numbers into result. */
void lone_rooms(int n, int q, const int* a, const int* b, int* result) {
    char* is_open = (char*)calloc((size_t)(n + 1) * (n + 1), 1);
    int* count = (int*)calloc(n + 1, sizeof(int));
    int lone = 0;
    for (int i = 0; i < q; i++) {
        int u = a[i], v = b[i];
        size_t uv = (size_t)u * (n + 1) + v, vu = (size_t)v * (n + 1) + u;
        int change = is_open[uv] ? -1 : 1;
        is_open[uv] ^= 1;
        is_open[vu] ^= 1;
        int rooms[2] = {u, v};
        for (int k = 0; k < 2; k++) {
            int room = rooms[k];
            if (count[room] == 1) lone--;
            count[room] += change;
            if (count[room] == 1) lone++;
        }
        result[i] = lone;
    }
    free(is_open);
    free(count);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* result = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &a[i], &b[i]);
    lone_rooms(n, q, a, b, result);
    for (int i = 0; i < q; i++) printf("%d ", result[i]);
    printf("\n");
    return 0;
}
