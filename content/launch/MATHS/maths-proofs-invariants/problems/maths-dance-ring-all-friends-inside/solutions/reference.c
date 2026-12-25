#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pair i joins from[i] and other[i]. Write the ring into ring and return its size. */
int dance_ring(int n, int m, const int* from, const int* other, int* ring) {
    int* head = (int*)malloc(sizeof(int) * (n + 1));
    int* next = (int*)malloc(sizeof(int) * 2 * m);
    int* to = (int*)malloc(sizeof(int) * 2 * m);
    int* place = (int*)malloc(sizeof(int) * (n + 1));
    int* looked = (int*)malloc(sizeof(int) * (n + 1));
    int* path = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i <= n; i++) head[i] = place[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = other[i];
        next[e] = head[from[i]];
        head[from[i]] = e++;
        to[e] = from[i];
        next[e] = head[other[i]];
        head[other[i]] = e++;
    }
    for (int i = 0; i <= n; i++) looked[i] = head[i];
    int size = 1;
    path[0] = 1;
    place[1] = 0;
    while (1) {
        int last = path[size - 1];
        int at = looked[last];
        while (at >= 0 && place[to[at]] >= 0) at = next[at];
        looked[last] = at;
        if (at < 0) break;
        place[to[at]] = size;
        path[size++] = to[at];
    }
    int first = size;
    for (int at = head[path[size - 1]]; at >= 0; at = next[at])
        if (place[to[at]] < first) first = place[to[at]];
    for (int i = first; i < size; i++) ring[i - first] = path[i];
    free(head);
    free(next);
    free(to);
    free(place);
    free(looked);
    free(path);
    return size - first;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* from = (int*)malloc(sizeof(int) * m);
    int* other = (int*)malloc(sizeof(int) * m);
    int* ring = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &other[i]);
    int k = dance_ring(n, m, from, other, ring);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d%c", ring[i], i + 1 < k ? ' ' : '\n');
    free(from);
    free(other);
    free(ring);
    return 0;
}
