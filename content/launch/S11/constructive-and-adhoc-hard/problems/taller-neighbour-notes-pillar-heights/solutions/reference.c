#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* b[i] is the taller neighbour of pillar i. Returns a malloc'd row of heights, or NULL if no row matches. */
int* restore_heights(int n, const int* b) {
    int* cap = (int*)malloc(n * sizeof(int));
    int* count = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(n * sizeof(int));
    int* heights = (int*)calloc(n, sizeof(int));
    int ok = 1;
    for (int i = 0; i < n; i++) {
        cap[i] = n;
        if (i > 0 && b[i - 1] < cap[i]) cap[i] = b[i - 1];
        if (i + 1 < n && b[i + 1] < cap[i]) cap[i] = b[i + 1];
        if (count[b[i]] == 0) first[b[i]] = i;
        last[b[i]] = i;
        count[b[i]]++;
    }
    for (int v = 1; v <= n && ok; v++) {
        if (count[v] == 0) continue;
        if (count[v] > 2 || (count[v] == 2 && last[v] - first[v] != 2)) {
            ok = 0;
            break;
        }
        int spot = -1;
        if (last[v] - 1 >= 0 && cap[last[v] - 1] == v) spot = last[v] - 1;
        if (first[v] + 1 < n && cap[first[v] + 1] == v) spot = first[v] + 1;
        if (spot < 0) ok = 0;
        else heights[spot] = v;
    }
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = n - 1; i >= 0; i--) {
        next[i] = head[cap[i]];
        head[cap[i]] = i;
    }
    int value = 1;
    for (int limit = 1; limit <= n && ok; limit++) {
        for (int i = head[limit]; i >= 0 && ok; i = next[i]) {
            if (heights[i] != 0) continue;
            while (count[value] != 0) value++;
            if (value > limit) ok = 0;
            else heights[i] = value++;
        }
    }
    free(cap);
    free(count);
    free(first);
    free(last);
    free(head);
    free(next);
    if (!ok) {
        free(heights);
        return NULL;
    }
    return heights;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        int* b = (int*)malloc(n * sizeof(int));
        for (int i = 0; i < n; i++) scanf("%d", &b[i]);
        int* heights = restore_heights(n, b);
        if (heights == NULL) {
            puts("-1");
        } else {
            for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", heights[i]);
            putchar('\n');
            free(heights);
        }
        free(b);
    }
    return 0;
}
