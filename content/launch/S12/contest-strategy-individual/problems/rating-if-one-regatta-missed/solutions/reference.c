#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void ratings_without_one(int start, int n, const int* perf, int* answer) {
    int* parent = (int*)malloc(n * sizeof(int));
    int* value = (int*)malloc(n * sizeof(int));
    int* active = (int*)malloc(n * sizeof(int));
    int holder[4001], stamp[4001];
    int real = start, size = 0;
    for (int v = 0; v <= 4000; v++) stamp[v] = -1;
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int i = 0; i < n; i++) {
        int p = perf[i], kept = 0;
        for (int j = 0; j < size; j++) {
            int node = active[j];
            int v = (3 * value[node] + p) / 4;
            if (stamp[v] == i) {
                parent[node] = holder[v];
            } else {
                value[node] = v;
                stamp[v] = i;
                holder[v] = node;
                active[kept++] = node;
            }
        }
        if (stamp[real] == i) {
            parent[i] = holder[real];
        } else {
            value[i] = real;
            active[kept++] = i;
        }
        size = kept;
        real = (3 * real + p) / 4;
    }
    for (int i = 0; i < n; i++) {
        int node = i;
        while (parent[node] != node) node = parent[node] = parent[parent[node]];
        answer[i] = value[node];
    }
    free(parent);
    free(value);
    free(active);
}

int main(void) {
    int n, start;
    if (scanf("%d %d", &n, &start) != 2) return 0;
    int* perf = (int*)malloc(n * sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &perf[i]);
    ratings_without_one(start, n, perf, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
