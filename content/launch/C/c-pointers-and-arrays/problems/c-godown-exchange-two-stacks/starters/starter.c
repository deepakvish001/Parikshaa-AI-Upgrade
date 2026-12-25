#include <stdio.h>

void exchange(int *a, int x, int *b, int y) {
    // TODO: your code here
}

int main(void) {
    static int row[100000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &row[i]) != 1) return 0;
    while (q--) {
        int i, x, j, y;
        if (scanf("%d %d %d %d", &i, &x, &j, &y) != 4) return 0;
        exchange(row + i - 1, x, row + j - 1, y);
    }
    for (int i = 0; i < n; i++) printf("%d%c", row[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
