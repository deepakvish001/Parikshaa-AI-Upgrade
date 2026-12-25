#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* routes holds m rows of u, v. Writes k counts and then the unreachable count into out. */
void ports_served(int n, int m, int (*routes)[2], int k, const int* bases, int* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int from = routes[i / 2][i % 2];
        nxt[i] = head[from];
        head[from] = i;
    }
    int* owner = (int*)calloc(n + 1, sizeof(int));
    int* queue = (int*)malloc(n * sizeof(int));
    memcpy(queue, bases, k * sizeof(int));
    qsort(queue, k, sizeof(int), by_value);
    int size = k;
    for (int i = 0; i < k; i++) owner[queue[i]] = queue[i];
    for (int i = 0; i < size; i++) {
        int x = queue[i];
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = routes[e / 2][1 - e % 2];
            if (!owner[y]) {
                owner[y] = owner[x];
                queue[size++] = y;
            }
        }
    }
    int* served = (int*)calloc(n + 1, sizeof(int));
    for (int x = 1; x <= n; x++) served[owner[x]]++;
    for (int i = 0; i < k; i++) out[i] = served[bases[i]];
    out[k] = served[0];
    free(head);
    free(nxt);
    free(owner);
    free(queue);
    free(served);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int (*routes)[2] = malloc((m + 1) * sizeof(*routes));
    for (int i = 0; i < m; i++) scanf("%d %d", &routes[i][0], &routes[i][1]);
    int* bases = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &bases[i]);
    int* out = (int*)malloc((k + 1) * sizeof(int));
    ports_served(n, m, routes, k, bases, out);
    for (int i = 0; i <= k; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
