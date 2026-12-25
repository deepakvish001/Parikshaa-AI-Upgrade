#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[r*m + c] is the height of the plot in row r, column c. Returns the count. */
int both_ponds(int n, int m, const int* h) {
    char* got = (char*)calloc(n * m, 1);
    int* todo = (int*)malloc(sizeof(int) * n * m);
    for (int side = 0; side < 2; side++) {
        int bit = 1 << side;
        int size = 0;
        for (int i = 0; i < n + m; i++) {
            int cell;
            if (i < m) cell = side == 0 ? i : (n - 1) * m + i;
            else cell = side == 0 ? (i - m) * m : (i - m) * m + m - 1;
            if (!(got[cell] & bit)) {
                got[cell] |= bit;
                todo[size++] = cell;
            }
        }
        for (int i = 0; i < size; i++) {
            int cell = todo[i], r = cell / m, c = cell % m;
            int next[4] = {r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1};
            for (int k = 0; k < 4; k++) {
                int to = next[k];
                if (to >= 0 && !(got[to] & bit) && h[to] >= h[cell]) {
                    got[to] |= bit;
                    todo[size++] = to;
                }
            }
        }
    }
    int total = 0;
    for (int i = 0; i < n * m; i++) total += got[i] == 3;
    free(got);
    free(todo);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* h = (int*)malloc(sizeof(int) * n * m);
    for (int i = 0; i < n * m; i++) scanf("%d", &h[i]);
    printf("%d\n", both_ponds(n, m, h));
    free(h);
    return 0;
}
