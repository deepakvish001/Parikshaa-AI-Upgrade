#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[u], right[u] are the offices below u (0 = none). Returns the office and writes the depth. */
int lowest_office(int n, const int* left, const int* right, int* depth) {
    int* order = (int*)malloc(n * sizeof(int));
    int size = 1;
    order[0] = 1;
    for (int i = 0; i < size; i++) {
        int u = order[i];
        if (left[u]) order[size++] = left[u];
        if (right[u]) order[size++] = right[u];
    }
    int* height = (int*)calloc(n + 1, sizeof(int));
    int* chosen = (int*)calloc(n + 1, sizeof(int));
    for (int i = size - 1; i >= 0; i--) {
        int u = order[i], a = left[u], b = right[u];
        if (height[a] > height[b]) chosen[u] = chosen[a];
        else if (height[b] > height[a]) chosen[u] = chosen[b];
        else chosen[u] = u;
        height[u] = 1 + (height[a] > height[b] ? height[a] : height[b]);
    }
    int office = chosen[1];
    *depth = height[1] - 1;
    free(order);
    free(height);
    free(chosen);
    return office;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d %d", &left[i], &right[i]) != 2) return 0;
    }
    int depth;
    int office = lowest_office(n, left, right, &depth);
    printf("%d %d\n", office, depth);
    free(left);
    free(right);
    return 0;
}
