#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_size(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

/* to[i] for i = 1..n. Return the largest number of transformers on loops. */
int most_on_loops(int n, int k, const int* to) {
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* down = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* chains = (int*)calloc(n + 1, sizeof(int));
    char* outside = (char*)calloc(n + 1, 1);
    int size = 0, made = 0;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int head = 0; head < size; head++) {
        int w = to[order[head]];
        if (--waiting[w] == 0) order[size++] = w;
    }
    for (int i = 0; i < size; i++) outside[order[i]] = 1;
    for (int i = 0; i < size; i++) {
        int v = order[i];
        int length = down[v] + 1;
        int w = to[v];
        if (outside[w] && length > down[w]) {
            if (down[w]) chains[made++] = down[w];
            down[w] = length;
        } else {
            chains[made++] = length;
        }
    }
    qsort(chains, made, sizeof(int), by_size);
    int total = n - size;
    for (int i = 0; i < made && i < k; i++) total += chains[i];
    free(waiting);
    free(down);
    free(order);
    free(chains);
    free(outside);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    printf("%d\n", most_on_loops(n, k, to));
    free(to);
    return 0;
}
