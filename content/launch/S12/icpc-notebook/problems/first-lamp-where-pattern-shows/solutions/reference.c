#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0] is switch 1. job k is (ls[k], xs[k]). Write one answer per job into answer. */
void lamps_needed(int n, const int* a, int q, const int* ls, const int* xs, int* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int k = 0; k < q; k++) { next[k] = head[ls[k]]; head[ls[k]] = k; }
    int val[30] = {0}, pos[30] = {0};
    for (int l = n; l >= 1; l--) {
        int v = a[l - 1], p = l;
        for (int b = 29; b >= 0 && v; b--) {
            if (!((v >> b) & 1)) continue;
            if (!val[b]) { val[b] = v; pos[b] = p; break; }
            if (p < pos[b]) {
                int t = val[b]; val[b] = v; v = t;
                t = pos[b]; pos[b] = p; p = t;
            }
            v ^= val[b];
        }
        for (int k = head[l]; k >= 0; k = next[k]) {
            int x = xs[k], last = l - 1;
            for (int b = 29; b >= 0; b--) {
                if (!((x >> b) & 1) || !val[b]) continue;
                x ^= val[b];
                if (pos[b] > last) last = pos[b];
            }
            answer[k] = x ? -1 : last - l + 1;
        }
    }
    free(head);
    free(next);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* ls = (int*)malloc(q * sizeof(int));
    int* xs = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &ls[k], &xs[k]);
    lamps_needed(n, a, q, ls, xs, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
