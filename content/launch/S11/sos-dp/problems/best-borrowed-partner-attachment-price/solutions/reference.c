#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the n answers into out */
void best_partner(int n, int m, const int* a, const int* f, const int* v, int* out) {
    int size = 1 << m;
    int* top = (int*)calloc(size, sizeof(int));
    int* who = (int*)calloc(size, sizeof(int));
    int* other = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) {
        int x = a[i], g = f[i], w = v[i];
        if (w > top[x]) {
            if (who[x] != g) other[x] = top[x];
            top[x] = w;
            who[x] = g;
        } else if (g != who[x] && w > other[x]) other[x] = w;
    }
    for (int bit = 0; bit < m; bit++) {
        for (int t = 0; t < size; t++) {
            if (!(t >> bit & 1)) continue;
            int s = t ^ (1 << bit);
            int w = top[s], g = who[s];
            if (!w) continue;
            if (w > top[t]) {
                int rest = who[t] != g ? top[t] : other[t];
                other[t] = rest > other[s] ? rest : other[s];
                top[t] = w;
                who[t] = g;
            } else {
                int rest = g != who[t] ? w : other[s];
                if (rest > other[t]) other[t] = rest;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        int t = (size - 1) ^ a[i];
        int price = who[t] != f[i] ? top[t] : other[t];
        out[i] = price ? price : -1;
    }
    free(top);
    free(who);
    free(other);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* f = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    best_partner(n, m, a, f, v, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(f);
    free(v);
    free(out);
    return 0;
}
