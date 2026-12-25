#include <stdio.h>
#include <stdlib.h>

static int held = 0;

/* take(0) gives NULL and counts nothing */
void *take(size_t bytes) {
    if (bytes == 0) return NULL;
    void *p = malloc(bytes);
    if (p == NULL) exit(1);
    held++;
    return p;
}

/* give_back(NULL) does nothing */
void give_back(void *p) {
    if (p == NULL) return;
    held--;
    free(p);
}

int *make_board(const int *price, int n) {
    int *spare = take((size_t)n * sizeof *spare);
    for (int i = 0; i < n; i++) spare[i] = price[i];
    int *board = take((size_t)n * sizeof *board);
    for (int i = 0; i < n; i++) board[i] = price[n - 1 - i];
    return board;
}

void close_board(int *board) {
    give_back(board);
}

int main(void) {
    int t;
    static int price[1000];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &price[i]) != 1) return 0;
        int *board = make_board(price, n);
        if (n == 0) printf("empty");
        else if (board == NULL) printf("no board");
        else
            for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", board[i]);
        int up = held;
        close_board(board);
        printf("\n%d %d\n", up, held);
    }
    return 0;
}
