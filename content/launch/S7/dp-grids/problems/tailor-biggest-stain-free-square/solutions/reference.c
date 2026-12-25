#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int biggest_square(int n, int m, char cloth[][501]) {
    int side[501] = {0};
    int best = 0;
    for (int r = 0; r < n; r++) {
        int corner = 0;
        for (int c = 1; c <= m; c++) {
            int above = side[c];
            if (cloth[r][c - 1] == '.') {
                int low = above < side[c - 1] ? above : side[c - 1];
                if (corner < low) low = corner;
                side[c] = 1 + low;
                if (side[c] > best) best = side[c];
            } else {
                side[c] = 0;
            }
            corner = above;
        }
    }
    return best;
}

int main(void) {
    static char cloth[500][501];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%500s", cloth[i]);
    printf("%d\n", biggest_square(n, m, cloth));
    return 0;
}
