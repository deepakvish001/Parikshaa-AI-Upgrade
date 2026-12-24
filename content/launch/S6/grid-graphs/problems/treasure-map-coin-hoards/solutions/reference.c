#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of m characters, . or o. Returns the number of hoards with at least k coins. */
int big_hoards(int n, int m, char** rows, int k) {
    int total = n * m;
    char* coin = (char*)malloc(total);
    int* todo = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) coin[v] = rows[v / m][v % m] == 'o';
    int answer = 0;
    for (int start = 0; start < total; start++) {
        if (!coin[start]) continue;
        coin[start] = 0;
        int top = 0, found = 0;
        todo[top++] = start;
        while (top > 0) {
            int v = todo[--top];
            found++;
            int r = v / m, c = v % m;
            for (int a = r - 1; a <= r + 1; a++) {
                for (int b = c - 1; b <= c + 1; b++) {
                    if (a >= 0 && a < n && b >= 0 && b < m && coin[a * m + b]) {
                        coin[a * m + b] = 0;
                        todo[top++] = a * m + b;
                    }
                }
            }
        }
        if (found >= k) answer++;
    }
    free(coin);
    free(todo);
    return answer;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    printf("%d\n", big_hoards(n, m, rows, k));
    return 0;
}
