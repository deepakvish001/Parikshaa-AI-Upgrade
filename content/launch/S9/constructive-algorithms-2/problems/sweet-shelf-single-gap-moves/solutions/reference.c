#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int shelf[80005], pos[80005], gap, total;

static void take(int place, int* moves) {
    int box = shelf[place];
    moves[total++] = place;
    shelf[gap] = box;
    pos[box] = gap;
    shelf[place] = 0;
    gap = place;
}

/* shelf[i] is the box in place i (0 = empty). Writes the moves and returns how many. */
int tidy_shelf(int n, int* moves) {
    for (int i = 1; i <= n; i++) pos[shelf[i]] = i;
    gap = pos[0];
    while (gap != n) take(pos[gap], moves);
    for (int i = 1; i < n; i++) {
        if (shelf[i] != i) {
            take(i, moves);
            while (gap != n) take(pos[gap], moves);
        }
    }
    return total;
}

int main(void) {
    static int moves[160010];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &shelf[i]);
    int m = tidy_shelf(n, moves);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf("%d%c", moves[i], i + 1 < m ? ' ' : '\n');
    return 0;
}
