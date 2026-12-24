#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* Cable i joins a[i] and b[i]. Return the number of cables needed, 0, or -1. */
int backup_ready(int n, int g, const int* generators, int m, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    char* power = (char*)calloc(n + 1, 1);
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = 0; i < g; i++) power[generators[i]] = 1;
    int dark = n - g;
    int answer = dark == 0 ? 0 : -1;
    for (int i = 0; i < m && answer == -1; i++) {
        int ra = root(parent, a[i]), rb = root(parent, b[i]);
        if (ra != rb) {
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            if (!(power[ra] && power[rb])) dark--;
            power[ra] = power[ra] || power[rb];
            parent[rb] = ra;
            size[ra] += size[rb];
        }
        if (dark == 0) answer = i + 1;
    }
    free(parent);
    free(size);
    free(power);
    return answer;
}

int main(void) {
    int n, g, m;
    if (scanf("%d %d %d", &n, &g, &m) != 3) return 0;
    int* generators = (int*)malloc(g * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < g; i++) scanf("%d", &generators[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", backup_ready(n, g, generators, m, a, b));
    free(generators);
    free(a);
    free(b);
    return 0;
}
