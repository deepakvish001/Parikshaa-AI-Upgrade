#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board has 6 numbers, row by row; 0 is the empty slot. Returns the fewest slides, or -1. */
int fewest_slides(const int* board) {
    static int slides[666666];
    static int order[720];
    const int power[6] = {100000, 10000, 1000, 100, 10, 1};
    const int near[6][3] = {{1, 3, -1}, {0, 2, 4}, {1, 5, -1}, {0, 4, -1}, {1, 3, 5}, {2, 4, -1}};
    int start = 0;
    for (int i = 0; i < 6; i++) start = start * 10 + board[i];
    slides[start] = 1;
    order[0] = start;
    int size = 1;
    for (int head = 0; head < size; head++) {
        int tray = order[head];
        if (tray == 123450) return slides[tray] - 1;
        int z = 0;
        while (tray / power[z] % 10 != 0) z++;
        for (int k = 0; k < 3; k++) {
            int y = near[z][k];
            if (y < 0) continue;
            int digit = tray / power[y] % 10;
            int after = tray - digit * power[y] + digit * power[z];
            if (slides[after] == 0) {
                slides[after] = slides[tray] + 1;
                order[size++] = after;
            }
        }
    }
    return -1;
}

int main(void) {
    int board[6];
    for (int i = 0; i < 6; i++) {
        if (scanf("%d", &board[i]) != 1) return 0;
    }
    printf("%d\n", fewest_slides(board));
    return 0;
}
