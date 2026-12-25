#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the moves of the lamp to out[0] and the longest run to out[1]. */
void lamp_report(const int* dosa, int n, const int* paratha, int m, int* out) {
    int i = 0, j = 0, moves = 0, run = 0, longest = 0, last = 0;
    for (int call = 0; call < n + m; call++) {
        int counter;
        if (j == m || (i < n && dosa[i] < paratha[j])) {
            counter = 1;
            i++;
        } else {
            counter = 2;
            j++;
        }
        if (counter == last) {
            run++;
        } else {
            moves += last ? 1 : 0;
            run = 1;
        }
        if (run > longest) longest = run;
        last = counter;
    }
    out[0] = moves;
    out[1] = longest;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* dosa = (int*)malloc(n * sizeof(int));
    int* paratha = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &dosa[i]);
    for (int i = 0; i < m; i++) scanf("%d", &paratha[i]);
    int out[2];
    lamp_report(dosa, n, paratha, m, out);
    printf("%d %d\n", out[0], out[1]);
    free(dosa);
    free(paratha);
    return 0;
}
