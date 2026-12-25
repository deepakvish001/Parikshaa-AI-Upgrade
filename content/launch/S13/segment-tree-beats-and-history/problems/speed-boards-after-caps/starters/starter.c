#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* steps[i] is {1, l, r, x}, {2, l, r, v} or {3, l, r, 0}. Writes the answers to out, returns how many. */
int speed_boards(int n, const int* limit, int q, long long (*steps)[4], int* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int k, g, q;
    if (scanf("%d %d %d", &k, &g, &q) != 3) return 0;
    int n = k * g;
    int* limit = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < k; j++) {
        scanf("%d", &limit[j * g]);
        for (int i = j * g + 1; i < (j + 1) * g; i++) limit[i] = limit[j * g];
    }
    long long (*steps)[4] = calloc(q, sizeof(*steps));
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &steps[i][0], &steps[i][1], &steps[i][2]);
        if (steps[i][0] != 3) scanf("%lld", &steps[i][3]);
    }
    int* out = (int*)malloc(q * sizeof(int));
    int asked = speed_boards(n, limit, q, steps, out);
    for (int i = 0; i < asked; i++) printf("%d\n", out[i]);
    free(limit);
    free(steps);
    free(out);
    return 0;
}
