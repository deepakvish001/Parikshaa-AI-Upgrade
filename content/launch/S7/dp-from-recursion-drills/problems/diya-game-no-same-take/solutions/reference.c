#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int first_move(int n, int k, const int* moves) {
    static int wins[100005], one[100005];
    for (int x = 1; x <= n; x++) {
        for (int i = 0; i < k; i++) {
            int m = moves[i];
            if (m > x) break;
            int y = x - m;
            if (wins[y] == 0 || (wins[y] == 1 && one[y] == m)) {
                if (wins[x] == 0) one[x] = m;
                if (++wins[x] == 2) break;
            }
        }
    }
    return one[n];
}

int main(void) {
    int n, k, moves[12];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &moves[i]);
    printf("%d\n", first_move(n, k, moves));
    return 0;
}
