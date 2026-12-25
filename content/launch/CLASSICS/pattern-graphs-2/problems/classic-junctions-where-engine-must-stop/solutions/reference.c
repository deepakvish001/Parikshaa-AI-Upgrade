#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Track i goes from from[i] to to[i]. Writes the safe junctions into found, returns how many. */
int safe_junctions(int n, int m, const int* from, const int* to, int* found) {
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next_track = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    for (int j = 0; j <= n; j++) head[j] = -1;
    for (int i = 0; i < m; i++) {
        left[from[i]]++;
        next_track[i] = head[to[i]];
        head[to[i]] = i;
    }
    int size = 0;
    for (int j = 1; j <= n; j++)
        if (left[j] == 0) order[size++] = j;
    for (int first = 0; first < size; first++) {
        int at = order[first];
        for (int i = head[at]; i >= 0; i = next_track[i]) {
            left[from[i]]--;
            if (left[from[i]] == 0) order[size++] = from[i];
        }
    }
    int k = 0;
    for (int j = 1; j <= n; j++)
        if (left[j] == 0) found[k++] = j;
    free(left);
    free(head);
    free(next_track);
    free(order);
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    int* found = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    int k = safe_junctions(n, m, from, to, found);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%s%d", i ? " " : "", found[i]);
    printf("\n");
    free(from);
    free(to);
    free(found);
    return 0;
}
