#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char gauge(char** rows, int a, int b) {
    int hi = a > b ? a : b, lo = a > b ? b : a;
    return rows[hi - 2][lo - 1];
}

/* rows[i - 2][j - 1] is the gauge between stations j < i. Write the order into line. */
void tour_order(int n, char** rows, int* line) {
    line[0] = 1;
    int size = 1, turn = 0;
    for (int v = 2; v <= n; v++) {
        int s = line[turn];
        if (gauge(rows, s, v) == 'B') {
            memmove(line + turn + 2, line + turn + 1, (size - turn - 1) * sizeof(int));
            line[++turn] = v;
            size++;
            if (turn + 1 < size && gauge(rows, v, line[turn + 1]) == 'B') turn++;
        } else {
            memmove(line + turn + 1, line + turn, (size - turn) * sizeof(int));
            line[turn] = v;
            size++;
            if (turn > 0 && gauge(rows, line[turn - 1], v) == 'M') turn--;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n - 1; i++) {
        rows[i] = (char*)malloc(n + 1);
        scanf("%s", rows[i]);
    }
    int* line = (int*)calloc(n, sizeof(int));
    tour_order(n, rows, line);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", line[i]);
    printf("\n");
    return 0;
}
