#include <stdio.h>
#include <stdlib.h>

/* Fills queue[] ('A' or 'B') and pos[] (1-based place in that queue) for the merged line. */
void merge_queues(const int *a, int n, const int *b, int m, char *queue, int *pos) {
    int i = 0, j = 0, k = 0;
    /* Both queues still have students: compare the two students at the front. */
    while (i < n && j < m) {
        /* <= sends queue A first on equal heights: this keeps the merge stable. */
        if (a[i] <= b[j]) { queue[k] = 'A'; pos[k++] = ++i; }
        else { queue[k] = 'B'; pos[k++] = ++j; }
    }
    /* One queue is empty now. The rest of the other queue is already in order. */
    while (i < n) { queue[k] = 'A'; pos[k++] = ++i; }
    while (j < m) { queue[k] = 'B'; pos[k++] = ++j; }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *a = malloc(sizeof(int) * n), *b = malloc(sizeof(int) * m);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    char *queue = malloc(n + m);
    int *pos = malloc(sizeof(int) * (n + m));
    merge_queues(a, n, b, m, queue, pos);
    for (int k = 0; k < n + m; k++) printf(k > 0 ? " %c%d" : "%c%d", queue[k], pos[k]);
    printf("\n");
    free(a); free(b); free(queue); free(pos);
    return 0;
}
