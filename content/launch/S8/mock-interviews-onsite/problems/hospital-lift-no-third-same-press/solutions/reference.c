#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* closed[f] is 1 for a closed floor. Returns the fewest presses or -1. */
int lift_presses(int n, int s, int t, int u, int d, const char* closed) {
    if (s == t) return 0;
    int size = (n + 1) * 5;
    int* dist = (int*)malloc(size * sizeof(int));
    int* queue = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) dist[i] = -1;
    int head = 0, tail = 0;
    queue[tail++] = s * 5;
    dist[s * 5] = 0;
    while (head < tail) {
        int state = queue[head++];
        int floor = state / 5, code = state % 5;
        for (int way = 0; way < 2; way++) {
            int to = way == 0 ? floor + u : floor - d;
            if (to < 1 || to > n || closed[to] || code == way * 2 + 2) continue;
            int next_state = to * 5 + (code == way * 2 + 1 ? way * 2 + 2 : way * 2 + 1);
            if (to == t) return dist[state] + 1;
            if (dist[next_state] < 0) {
                dist[next_state] = dist[state] + 1;
                queue[tail++] = next_state;
            }
        }
    }
    return -1;
}

int main(void) {
    int n, s, t, u, d, m;
    if (scanf("%d %d %d %d %d %d", &n, &s, &t, &u, &d, &m) != 6) return 0;
    char* closed = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) {
        int f;
        scanf("%d", &f);
        closed[f] = 1;
    }
    printf("%d\n", lift_presses(n, s, t, u, d, closed));
    return 0;
}
