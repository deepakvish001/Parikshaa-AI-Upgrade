#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds '.', '#', 'L'. Returns the count and writes the biggest size. */
int dark_islands(int r, int c, char** grid, int* biggest) {
    char* seen = (char*)calloc((size_t)r * c, 1);
    int* st = (int*)malloc((size_t)r * c * sizeof(int));
    int di[4] = {-1, 1, 0, 0}, dj[4] = {0, 0, -1, 1};
    int cnt = 0;
    *biggest = 0;
    for (int s = 0; s < r * c; s++) {
        if (grid[s / c][s % c] == '.' || seen[s]) continue;
        seen[s] = 1;
        int top = 0, sz = 0, lit = 0;
        st[top++] = s;
        while (top > 0) {
            int x = st[--top];
            int i = x / c, j = x % c;
            sz++;
            if (grid[i][j] == 'L') lit = 1;
            for (int k = 0; k < 4; k++) {
                int a = i + di[k], b = j + dj[k];
                if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] != '.' && !seen[a * c + b]) {
                    seen[a * c + b] = 1;
                    st[top++] = a * c + b;
                }
            }
        }
        if (!lit) {
            cnt++;
            if (sz > *biggest) *biggest = sz;
        }
    }
    free(seen);
    free(st);
    return cnt;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char** grid = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        grid[i] = (char*)malloc(c + 1);
        scanf("%s", grid[i]);
    }
    int biggest;
    int cnt = dark_islands(r, c, grid, &biggest);
    printf("%d %d\n", cnt, biggest);
    return 0;
}
