#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_moves(int n) {
    int* moves = (int*)calloc(n + 1, sizeof(int));
    for (int x = 2; x <= n; x++) {
        int best = moves[x - 1];
        if (x % 2 == 0 && moves[x / 2] < best) best = moves[x / 2];
        if (x % 3 == 0 && moves[x / 3] < best) best = moves[x / 3];
        moves[x] = best + 1;
    }
    int answer = moves[n];
    free(moves);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d\n", fewest_moves(n));
    return 0;
}
