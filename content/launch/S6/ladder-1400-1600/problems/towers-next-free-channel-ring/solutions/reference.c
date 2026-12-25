#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the channel of tower i into given[i]. */
void give_channels(int n, int q, const int* wishes, int* given) {
    int* look = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) look[i] = i;
    for (int i = 0; i < q; i++) {
        int c = wishes[i];
        while (look[c] != c) {
            look[c] = look[look[c]];
            c = look[c];
        }
        given[i] = c;
        look[c] = c % n + 1;
    }
    free(look);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* wishes = (int*)malloc(q * sizeof(int));
    int* given = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &wishes[i]);
    give_channels(n, q, wishes, given);
    for (int i = 0; i < q; i++) printf("%d%c", given[i], i + 1 < q ? ' ' : '\n');
    return 0;
}
