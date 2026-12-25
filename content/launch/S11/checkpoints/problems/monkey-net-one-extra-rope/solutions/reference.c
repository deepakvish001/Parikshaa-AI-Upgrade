#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rope i joins a[i] and b[i] (n - 1 ropes). Write the answer for knot v into answer[v - 1]. */
void extra_rope(int n, const int* a, const int* b, int* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* want = (int*)calloc(n + 1, sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1;
    int used = 0;
    for (int i = 0; i + 1 < n; i++) {
        to[used] = b[i];
        next[used] = head[a[i]];
        head[a[i]] = used++;
        to[used] = a[i];
        next[used] = head[b[i]];
        head[b[i]] = used++;
    }
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int v = order[i];
        for (int k = head[v]; k >= 0; k = next[k])
            if (to[k] != parent[v]) {
                parent[to[k]] = v;
                order[size++] = to[k];
            }
    }
    for (int i = n - 1; i > 0; i--) value[parent[order[i]]] ^= value[order[i]] + 1;
    for (int i = 1; i < n; i++) {
        int v = order[i], p = parent[v];
        if (want[p] < 0) want[v] = -1;
        else want[v] = (want[p] ^ value[p] ^ (value[v] + 1)) - 1;
    }
    for (int v = 1; v <= n; v++) {
        int length = want[v] >= 0 ? value[v] ^ want[v] : 0;
        answer[v - 1] = length > 0 ? length : -1;
    }
    free(head); free(next); free(to); free(parent); free(order); free(value); free(want);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i + 1 < n; i++) scanf("%d %d", &a[i], &b[i]);
    extra_rope(n, a, b, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(a); free(b); free(answer);
    return 0;
}
