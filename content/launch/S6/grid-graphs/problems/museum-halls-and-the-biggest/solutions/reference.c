#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* plan holds n strings of m characters, . or #. Writes the two answers. */
void hall_summary(int n, int m, char** plan, int* halls, int* biggest) {
    int total = n * m;
    char* open = (char*)malloc(total);
    int* todo = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) open[v] = plan[v / m][v % m] == '.';
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    *halls = 0;
    *biggest = 0;
    for (int start = 0; start < total; start++) {
        if (!open[start]) continue;
        (*halls)++;
        open[start] = 0;
        int top = 0, cells = 0;
        todo[top++] = start;
        while (top > 0) {
            int v = todo[--top];
            cells++;
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && open[a * m + b]) {
                    open[a * m + b] = 0;
                    todo[top++] = a * m + b;
                }
            }
        }
        if (cells > *biggest) *biggest = cells;
    }
    free(open);
    free(todo);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** plan = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        plan[i] = (char*)malloc(m + 1);
        scanf("%s", plan[i]);
    }
    int halls, biggest;
    hall_summary(n, m, plan, &halls, &biggest);
    printf("%d %d\n", halls, biggest);
    return 0;
}
