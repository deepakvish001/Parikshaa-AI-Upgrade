#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* path i joins from[i] and other[i]. Return the count and write the smallest stall (0 if none). */
int winning_stalls(int n, const int* from, const int* other, int* smallest) {
    int* head = (int*)malloc(sizeof(int) * (n + 1));
    int* next = (int*)malloc(sizeof(int) * 2 * n);
    int* to = (int*)malloc(sizeof(int) * 2 * n);
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(sizeof(int) * n);
    int* good = (int*)calloc(n + 1, sizeof(int));
    int* below = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int i = 0; i < n - 1; i++) {
        to[e] = other[i];
        next[e] = head[from[i]];
        head[from[i]] = e++;
        to[e] = from[i];
        next[e] = head[other[i]];
        head[other[i]] = e++;
    }
    order[0] = 1;
    int size = 1;
    for (int k = 0; k < size; k++) {
        int v = order[k];
        for (int at = head[v]; at >= 0; at = next[at])
            if (to[at] != parent[v]) {
                parent[to[at]] = v;
                order[size++] = to[at];
            }
    }
    for (int k = n - 1; k > 0; k--) {
        int v = order[k];
        good[parent[v]] += good[v] == 0;
    }
    for (int i = 0; i <= n; i++) below[i] = good[i];
    for (int k = 1; k < n; k++) {
        int v = order[k];
        int others = good[parent[v]] - (below[v] == 0);
        good[v] += others == 0;
    }
    int total = 0;
    *smallest = 0;
    for (int s = 1; s <= n; s++)
        if (good[s]) {
            total++;
            if (!*smallest) *smallest = s;
        }
    free(head);
    free(next);
    free(to);
    free(parent);
    free(order);
    free(good);
    free(below);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* from = (int*)malloc(sizeof(int) * n);
    int* other = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &other[i]);
    int smallest;
    int total = winning_stalls(n, from, other, &smallest);
    printf("%d %d\n", total, smallest);
    free(from);
    free(other);
    return 0;
}
