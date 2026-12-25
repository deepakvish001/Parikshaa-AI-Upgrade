#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[v] and right[v] are the next stations (0 for none). Write answer[i] for queries[i]. */
void closed_heights(int n, const int* left, const int* right, int q, const int* queries, int* answer) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* deep = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    int* first = (int*)calloc(n, sizeof(int));
    int* second = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int v = order[i];
        int kids[2] = {left[v], right[v]};
        for (int k = 0; k < 2; k++) {
            if (!kids[k]) continue;
            depth[kids[k]] = depth[v] + 1;
            order[size++] = kids[k];
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        deep[v] = depth[v];
        if (left[v] && deep[left[v]] > deep[v]) deep[v] = deep[left[v]];
        if (right[v] && deep[right[v]] > deep[v]) deep[v] = deep[right[v]];
    }
    for (int d = 0; d < n; d++) first[d] = second[d] = d - 1;
    for (int i = 0; i < n; i++) {
        int d = depth[order[i]], r = deep[order[i]];
        if (r > first[d]) {
            second[d] = first[d];
            first[d] = r;
        } else if (r > second[d]) {
            second[d] = r;
        }
    }
    for (int i = 0; i < q; i++) {
        int x = queries[i], d = depth[x];
        answer[i] = deep[x] == first[d] ? second[d] : first[d];
    }
    free(depth);
    free(deep);
    free(order);
    free(first);
    free(second);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* queries = (int*)calloc(q, sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int v = 1; v <= n; v++) scanf("%d %d", &left[v], &right[v]);
    for (int i = 0; i < q; i++) scanf("%d", &queries[i]);
    closed_heights(n, left, right, q, queries, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(left);
    free(right);
    free(queries);
    free(answer);
    return 0;
}
