#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* weight[i], nxt[i] belong to crate i (index 0 unused). Write the n crate numbers into out. */
void flip_loads(int n, long long limit, int head, const int* weight, const int* nxt, int* out) {
    int* load = (int*)malloc((n + 1) * sizeof(int));
    int done = 0, size = 0;
    long long total = 0;
    for (int node = head; node != 0; node = nxt[node]) {
        load[size++] = node;
        total += weight[node];
        if (total >= limit) {
            while (size > 0) out[done++] = load[--size];
            total = 0;
        }
    }
    for (int i = 0; i < size; i++) out[done++] = load[i];
    free(load);
}

int main(void) {
    int n, head;
    long long limit;
    if (scanf("%d %lld %d", &n, &limit, &head) != 3) return 0;
    int* weight = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* out = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &weight[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    flip_loads(n, limit, head, weight, nxt, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(weight);
    free(nxt);
    free(out);
    return 0;
}
