#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows[i][j] is '1' when room i+1 lists room j+1. Returns the doubtful pairs and writes the room. */
int register_check(int n, char** rows, int* room) {
    int* times = (int*)calloc(n + 1, sizeof(int));
    int total = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (rows[i][j] != rows[j][i]) {
                total++;
                times[i + 1]++;
                times[j + 1]++;
            }
        }
    }
    *room = 0;
    for (int r = 1; r <= n; r++)
        if (times[r] > times[*room]) *room = r;
    free(times);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(n + 1);
        scanf("%s", rows[i]);
    }
    int room;
    int total = register_check(n, rows, &room);
    printf("%d %d\n", total, room);
    return 0;
}
