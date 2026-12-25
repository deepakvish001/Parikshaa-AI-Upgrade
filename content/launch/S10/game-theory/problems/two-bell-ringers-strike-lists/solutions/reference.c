#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the counts of asha, bala, first and second for s = 1..n into out. */
void ring_outcomes(int n, const int* a, int p, const int* b, int q, int* out) {
    char* win_a = (char*)calloc(n + 1, 1);
    char* win_b = (char*)calloc(n + 1, 1);
    out[0] = out[1] = out[2] = out[3] = 0;
    for (int s = 1; s <= n; s++) {
        for (int i = 0; i < p; i++) if (a[i] <= s && !win_b[s - a[i]]) win_a[s] = 1;
        for (int i = 0; i < q; i++) if (b[i] <= s && !win_a[s - b[i]]) win_b[s] = 1;
        out[win_a[s] ? (win_b[s] ? 2 : 0) : (win_b[s] ? 1 : 3)]++;
    }
    free(win_a);
    free(win_b);
}

int main(void) {
    int n, p, q, a[10], b[10], out[4];
    if (scanf("%d %d", &n, &p) != 2) return 0;
    for (int i = 0; i < p; i++) scanf("%d", &a[i]);
    scanf("%d", &q);
    for (int i = 0; i < q; i++) scanf("%d", &b[i]);
    ring_outcomes(n, a, p, b, q, out);
    printf("%d %d %d %d\n", out[0], out[1], out[2], out[3]);
    return 0;
}
