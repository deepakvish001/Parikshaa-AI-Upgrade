#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* val and after use dancers 1..n. Write the n + 1 numbers of the new ring into result. */
void join_ring(int n, const int* val, const int* after, int start, int x, int* result) {
    int* ring = (int*)malloc(n * sizeof(int));
    int node = start;
    for (int i = 0; i < n; i++) {
        ring[i] = val[node];
        node = after[node];
    }
    int place = 1;
    for (int i = 0; i < n; i++) {
        int a = ring[i], b = ring[(i + 1) % n];
        int fits = (a <= x && x <= b) || (a > b && (x >= a || x <= b));
        if (fits) {
            place = i + 1;
            break;
        }
    }
    for (int i = 0; i < place; i++) result[i] = ring[i];
    result[place] = x;
    for (int i = place; i < n; i++) result[i + 1] = ring[i];
    free(ring);
}

int main(void) {
    int n, start, x;
    if (scanf("%d %d %d", &n, &start, &x) != 3) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int));
    int* result = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &after[i]);
    join_ring(n, val, after, start, x, result);
    for (int i = 0; i <= n; i++) printf("%d ", result[i]);
    printf("\n");
    return 0;
}
