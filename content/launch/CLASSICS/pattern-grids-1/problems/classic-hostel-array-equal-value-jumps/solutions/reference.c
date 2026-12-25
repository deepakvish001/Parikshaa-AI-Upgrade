#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* tag[i] is the tag of locker i. Returns the fewest moves from 0 to n - 1. */
int fewest_hops(int n, const int* tag) {
    static int first[1000001];
    static int later[100000], moves[100000], order[100000];
    for (int i = n - 1; i >= 0; i--) {
        later[i] = first[tag[i]] - 1;
        first[tag[i]] = i + 1;
        moves[i] = -1;
    }
    moves[0] = 0;
    order[0] = 0;
    int size = 1;
    for (int head = 0; head < size; head++) {
        int i = order[head];
        for (int j = first[tag[i]] - 1; j >= 0; j = later[j]) {
            if (moves[j] == -1) {
                moves[j] = moves[i] + 1;
                order[size++] = j;
            }
        }
        first[tag[i]] = 0;
        for (int j = i - 1; j <= i + 1; j += 2) {
            if (j >= 0 && j < n && moves[j] == -1) {
                moves[j] = moves[i] + 1;
                order[size++] = j;
            }
        }
    }
    return moves[n - 1];
}

int main(void) {
    static int tag[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &tag[i]);
    printf("%d\n", fewest_hops(n, tag));
    return 0;
}
