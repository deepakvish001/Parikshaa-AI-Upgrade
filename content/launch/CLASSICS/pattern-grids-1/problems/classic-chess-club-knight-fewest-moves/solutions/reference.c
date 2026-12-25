#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest knight moves from (0, 0) to (x, y). */
int fewest_knight_moves(int x, int y) {
    static int moves[93025], order[93025];
    x = abs(x);
    y = abs(y);
    int side = (x > y ? x : y) + 5;
    for (int c = 0; c < side * side; c++) moves[c] = -1;
    const int p[8] = {2, 1, 2, -1, 1, -2, -1, -2};
    const int q[8] = {1, 2, -1, 2, -2, 1, -2, -1};
    int goal = (x + 2) * side + y + 2;
    order[0] = 2 * side + 2;
    moves[order[0]] = 0;
    int size = 1;
    for (int head = 0; head < size; head++) {
        int cell = order[head];
        if (cell == goal) break;
        int i = cell / side, j = cell % side;
        for (int k = 0; k < 8; k++) {
            int a = i + p[k], b = j + q[k];
            if (a >= 0 && a < side && b >= 0 && b < side && moves[a * side + b] == -1) {
                moves[a * side + b] = moves[cell] + 1;
                order[size++] = a * side + b;
            }
        }
    }
    return moves[goal];
}

int main(void) {
    int x, y;
    if (scanf("%d %d", &x, &y) != 2) return 0;
    printf("%d\n", fewest_knight_moves(x, y));
    return 0;
}
