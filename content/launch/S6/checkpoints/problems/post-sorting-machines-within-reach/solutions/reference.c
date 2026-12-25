#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n; busy and has are strings, character 0 is office 1. */
int new_machines(int n, int r, const int* up, const char* busy, const char* has) {
    const int FAR = 1000000000;
    int* wait = (int*)malloc((n + 1) * sizeof(int));
    int* near = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) {
        wait[i] = busy[i - 1] == '1' ? 0 : -FAR;
        near[i] = has[i - 1] == '1' ? 0 : FAR;
    }
    int total = 0;
    for (int v = n; v >= 1; v--) {
        if ((long long)wait[v] + near[v] <= r) wait[v] = -FAR;
        if (wait[v] == r || (v == 1 && wait[v] >= 0)) {
            total++;
            near[v] = 0;
            wait[v] = -FAR;
        }
        if (v > 1) {
            int p = up[v];
            if (wait[v] + 1 > wait[p]) wait[p] = wait[v] + 1;
            if (near[v] + 1 < near[p]) near[p] = near[v] + 1;
        }
    }
    free(wait);
    free(near);
    return total;
}

int main(void) {
    int n, r;
    if (scanf("%d %d", &n, &r) != 2) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    char* busy = (char*)malloc(n + 2);
    char* has = (char*)malloc(n + 2);
    scanf("%s %s", busy, has);
    printf("%d\n", new_machines(n, r, up, busy, has));
    return 0;
}
