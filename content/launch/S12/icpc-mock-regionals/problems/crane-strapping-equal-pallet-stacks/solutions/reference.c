#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Batch i has c[i] pallets of level e[i]. Writes the n heights into out. */
void tower_heights(int n, const int* e, const int* c, int* out) {
    int* tower = (int*)malloc((32 * (size_t)n + 5) * sizeof(int));
    int size = 0;
    int leftOver[64];
    for (int i = 0; i < n; i++) {
        int level = e[i], amount = c[i], odd = 0;
        while (amount > 0) {
            if (size > 0 && tower[size - 1] == level) {
                size--;
                int up = level + 1;
                while (size > 0 && tower[size - 1] == up) {
                    size--;
                    up++;
                }
                tower[size++] = up;
                amount--;
            }
            if (amount & 1) leftOver[odd++] = level;
            amount >>= 1;
            level++;
        }
        while (odd > 0) tower[size++] = leftOver[--odd];
        out[i] = size;
    }
    free(tower);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* e = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &e[i], &c[i]);
    tower_heights(n, e, c, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(e);
    free(c);
    free(out);
    return 0;
}
