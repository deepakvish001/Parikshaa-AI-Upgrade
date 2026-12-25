#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* corridor i goes from door from[i] to door to[i], for i = 1..m. Writes the corridor of each asked move into out. */
void signboard_walk(int n, int m, const int* from, const int* to, int q, const long long* times, int* out) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* list = (int*)malloc(m * sizeof(int));
    for (int i = 1; i <= m; i++) start[from[i] + 1]++;
    for (int u = 1; u <= n; u++) start[u + 1] += start[u];
    int* filled = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= m; i++) list[start[from[i]] + filled[from[i]]++] = i;
    int* board = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= m; i++) last[i] = -1;
    int room = 1024, door = 1, first = 0, step = 0;
    int* moves = (int*)malloc(room * sizeof(int));
    while (step - first < m) {
        int at = board[door];
        int c = list[start[door] + at];
        board[door] = at + 1 < filled[door] ? at + 1 : 0;
        if (last[c] >= first) first = last[c] + 1;
        last[c] = step;
        if (step == room) {
            room *= 2;
            moves = (int*)realloc(moves, room * sizeof(int));
        }
        moves[step++] = c;
        door = to[c];
    }
    for (int k = 0; k < q; k++) {
        long long i = times[k] - 1;
        if (i >= step) i = first + (i - first) % m;
        out[k] = moves[i];
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 1; i <= m; i++) scanf("%d %d", &from[i], &to[i]);
    long long* times = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &times[i]);
    int* out = (int*)malloc(q * sizeof(int));
    signboard_walk(n, m, from, to, q, times, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
