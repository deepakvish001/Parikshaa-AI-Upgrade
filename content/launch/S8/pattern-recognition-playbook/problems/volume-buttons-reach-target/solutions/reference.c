#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest presses from level s to level t, or -1. */
int fewest_presses(int M, int s, int t, int a, int b, int c, const int* broken) {
    int* steps = (int*)malloc((M + 1) * sizeof(int));
    char* bad = (char*)calloc(M + 1, 1);
    int* order = (int*)malloc((M + 1) * sizeof(int));
    for (int i = 0; i <= M; i++) steps[i] = -1;
    for (int i = 0; i < c; i++) bad[broken[i]] = 1;
    steps[s] = 0;
    order[0] = s;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int v = order[head];
        if (v == t) break;
        int to[3] = {v + a < M ? v + a : M, v - b > 0 ? v - b : 0, v / 2};
        for (int i = 0; i < 3; i++) {
            int w = to[i];
            if (steps[w] == -1 && !bad[w]) {
                steps[w] = steps[v] + 1;
                order[tail++] = w;
            }
        }
    }
    int answer = steps[t];
    free(steps);
    free(bad);
    free(order);
    return answer;
}

int main(void) {
    int M, s, t, a, b, c;
    if (scanf("%d %d %d %d %d %d", &M, &s, &t, &a, &b, &c) != 6) return 0;
    int* broken = (int*)malloc((c + 1) * sizeof(int));
    for (int i = 0; i < c; i++) scanf("%d", &broken[i]);
    printf("%d\n", fewest_presses(M, s, t, a, b, c, broken));
    free(broken);
    return 0;
}
