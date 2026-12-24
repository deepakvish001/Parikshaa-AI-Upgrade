#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[i] is the student who gets the chit from i. Returns the run and writes the student. */
int longest_chit(int n, const int* to, int* student) {
    int* run = (int*)calloc(n + 1, sizeof(int));
    int* pos = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)malloc((n + 1) * sizeof(int));
    for (int s = 1; s <= n; s++) {
        int u = s, size = 0;
        while (!run[u] && !pos[u]) {
            path[size++] = u;
            pos[u] = size;
            u = to[u];
        }
        if (!run[u]) {
            int first = pos[u];
            int length = size - first + 1;
            while (size >= first) run[path[--size]] = length;
        }
        while (size > 0) {
            int v = path[--size];
            run[v] = run[to[v]] + 1;
        }
    }
    int who = 1;
    for (int s = 2; s <= n; s++)
        if (run[s] > run[who]) who = s;
    int best = run[who];
    *student = who;
    free(run); free(pos); free(path);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    int who;
    int best = longest_chit(n, to, &who);
    printf("%d %d\n", best, who);
    free(to);
    return 0;
}
