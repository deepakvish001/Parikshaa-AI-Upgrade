#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* plan holds n strings of m characters, . or #. Returns the number of good walls. */
int good_walls(int n, int m, char** plan, int k) {
    int area = n * m, halls = 0, good = 0;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    int* label = (int*)calloc(area, sizeof(int));
    int* tiles = (int*)calloc(area + 1, sizeof(int));
    int* todo = (int*)malloc(area * sizeof(int));
    for (int start = 0; start < area; start++) {
        if (plan[start / m][start % m] != '.' || label[start]) continue;
        label[start] = ++halls;
        int top = 0, found = 0;
        todo[top++] = start;
        while (top > 0) {
            int v = todo[--top];
            found++;
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && plan[a][b] == '.' && !label[a * m + b]) {
                    label[a * m + b] = halls;
                    todo[top++] = a * m + b;
                }
            }
        }
        tiles[halls] = found;
    }
    for (int v = 0; v < area; v++) {
        if (plan[v / m][v % m] != '#') continue;
        int seen[4] = {0, 0, 0, 0}, total = 1;
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            int hall = label[a * m + b];
            if (hall && hall != seen[0] && hall != seen[1] && hall != seen[2]) {
                seen[d] = hall;
                total += tiles[hall];
            }
        }
        if (total >= k) good++;
    }
    free(label);
    free(tiles);
    free(todo);
    return good;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    char** plan = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        plan[i] = (char*)malloc(m + 1);
        scanf("%s", plan[i]);
    }
    printf("%d\n", good_walls(n, m, plan, k));
    return 0;
}
