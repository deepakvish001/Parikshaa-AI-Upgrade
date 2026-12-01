#include <stdio.h>
#include <stdlib.h>

/* Deal every card; the turn moves 1 seat, or 2 seats after a joker (0). */
int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    int *cards = malloc(sizeof(int) * n), *owner = malloc(sizeof(int) * n);
    int *count = calloc(p + 1, sizeof(int)), *start = calloc(p + 1, sizeof(int));
    int turn = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &cards[i]) != 1) return 0;
        owner[i] = turn;
        count[turn]++;
        turn = (turn + (cards[i] == 0 ? 2 : 1)) % p;
    }
    for (int k = 0; k < p; k++) start[k + 1] = start[k] + count[k];
    int *fill = malloc(sizeof(int) * (p + 1)), *grouped = malloc(sizeof(int) * n);
    for (int k = 0; k <= p; k++) fill[k] = start[k];
    for (int i = 0; i < n; i++) grouped[fill[owner[i]]++] = cards[i];
    char *out = malloc((size_t)n * 3 + (size_t)p * 8 + 2);
    size_t pos = 0;
    for (int k = 0; k < p; k++) {
        pos += sprintf(out + pos, "%d", count[k]);
        for (int j = start[k]; j < start[k + 1]; j++) pos += sprintf(out + pos, " %d", grouped[j]);
        out[pos++] = '\n';
    }
    fwrite(out, 1, pos, stdout);
    return 0;
}
