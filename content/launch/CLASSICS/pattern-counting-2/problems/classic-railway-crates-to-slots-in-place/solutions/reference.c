#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The crate in slot i has label v[i] and must go to slot idx[i]. Change v in place. */
void rearrange(int n, int* v, int* idx) {
    for (int i = 0; i < n; i++) {
        while (idx[i] != i) {
            int t = idx[i];
            int label = v[t];
            v[t] = v[i];
            v[i] = label;
            idx[i] = idx[t];
            idx[t] = t;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    int* idx = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    for (int i = 0; i < n; i++) scanf("%d", &idx[i]);
    rearrange(n, v, idx);
    for (int i = 0; i < n; i++) printf("%d%c", v[i], i + 1 < n ? ' ' : '\n');
    free(v);
    free(idx);
    return 0;
}
