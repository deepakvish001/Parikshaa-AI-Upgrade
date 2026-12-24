#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into seen[p - 1] the ropes tied when platform p is first reached. */
void ropes_seen(int n, const int* left, const int* right, int* seen) {
    int* way = (int*)malloc((n + 1) * sizeof(int));
    memcpy(way, right, (n + 1) * sizeof(int));
    int at = 1, ropes = 0;
    while (at) {
        if (!left[at]) {
            seen[at - 1] = ropes;
            at = way[at];
            continue;
        }
        int q = left[at];
        while (way[q] && way[q] != at) q = way[q];
        if (!way[q]) {
            seen[at - 1] = ropes;
            way[q] = at;
            ropes++;
            at = left[at];
        } else {
            way[q] = 0;
            ropes--;
            at = way[at];
        }
    }
    free(way);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* seen = (int*)calloc(n, sizeof(int));
    for (int p = 1; p <= n; p++) scanf("%d %d", &left[p], &right[p]);
    ropes_seen(n, left, right, seen);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", seen[i]);
    printf("\n");
    free(left);
    free(right);
    free(seen);
    return 0;
}
