#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int surplus_boards(int n, const int* parent, const int* w, int* covered) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    char* inside = (char*)calloc(n + 1, 1);
    for (int i = 1; i <= n; i++) total[i] = w[i];
    for (int i = n; i > 1; i--) total[parent[i]] += total[i];
    int boards = 0;
    *covered = 0;
    for (int i = 1; i <= n; i++) {
        if (i > 1 && inside[parent[i]]) {
            inside[i] = 1;
        } else if (total[i] >= 0) {
            inside[i] = 1;
            boards++;
        }
        if (inside[i]) (*covered)++;
    }
    free(total);
    free(inside);
    return boards;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &w[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    int covered;
    int boards = surplus_boards(n, parent, w, &covered);
    printf("%d %d\n", boards, covered);
    free(w);
    free(parent);
    return 0;
}
