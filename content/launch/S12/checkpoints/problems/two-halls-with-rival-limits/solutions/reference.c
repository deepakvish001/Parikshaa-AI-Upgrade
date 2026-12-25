#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes n letters 'A' / 'B' into hall; edges holds 2m member numbers. */
void split_halls(int n, int m, const int* a, const int* b, const int* edges, char* hall) {
    int* start = calloc(n + 2, sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* same = calloc(n, sizeof(int));
    for (int i = 0; i < 2 * m; i++) same[edges[i] - 1]++;
    for (int i = 0; i < n; i++) start[i + 1] = start[i] + same[i];
    int* fill = malloc(n * sizeof(int));
    memcpy(fill, start, n * sizeof(int));
    for (int i = 0; i < m; i++) {
        int u = edges[2 * i] - 1, v = edges[2 * i + 1] - 1;
        to[fill[u]++] = v;
        to[fill[v]++] = u;
    }
    /* a member is in the ring queue at most once */
    int* ring = malloc(n * sizeof(int));
    char* queued = calloc(n, 1);
    int head = 0, size = 0;
    memset(hall, 'A', n);
    for (int i = 0; i < n; i++)
        if (same[i] > a[i]) {
            ring[size++] = i;
            queued[i] = 1;
        }
    while (size) {
        int v = ring[head];
        head = (head + 1) % n;
        size--;
        queued[v] = 0;
        char old = hall[v];
        if (same[v] <= (old == 'A' ? a[v] : b[v])) continue;
        hall[v] = old == 'A' ? 'B' : 'A';
        same[v] = start[v + 1] - start[v] - same[v];
        for (int i = start[v]; i < start[v + 1]; i++) {
            int u = to[i];
            if (hall[u] == old) {
                same[u]--;
            } else {
                same[u]++;
                if (!queued[u] && same[u] > (hall[u] == 'A' ? a[u] : b[u])) {
                    ring[(head + size++) % n] = u;
                    queued[u] = 1;
                }
            }
        }
    }
    free(start);
    free(to);
    free(same);
    free(fill);
    free(ring);
    free(queued);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(n * sizeof(int));
    int* edges = malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &edges[i]);
    char* hall = calloc(n + 1, 1);
    split_halls(n, m, a, b, edges, hall);
    printf("%s\n", hall);
    return 0;
}
