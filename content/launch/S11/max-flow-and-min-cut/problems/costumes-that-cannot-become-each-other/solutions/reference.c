#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char later[201][201];
static int match[201];

static int augment(int n, int x, char* used) {
    for (int y = 1; y <= n; y++) {
        if (!later[x][y] || used[y]) continue;
        used[y] = 1;
        if (!match[y] || augment(n, match[y], used)) {
            match[y] = x;
            return 1;
        }
    }
    return 0;
}

/* rules[2i], rules[2i+1] = a, b. Writes a largest group to group and returns its size. */
int largest_group(int n, int m, const int* rules, int* group) {
    for (int i = 0; i < m; i++) later[rules[2 * i]][rules[2 * i + 1]] = 1;
    for (int k = 1; k <= n; k++)
        for (int i = 1; i <= n; i++)
            if (later[i][k])
                for (int j = 1; j <= n; j++) later[i][j] |= later[k][j];
    for (int x = 1; x <= n; x++) {
        char used[201] = {0};
        augment(n, x, used);
    }
    char matched[201] = {0}, leftDone[201] = {0}, rightDone[201] = {0};
    for (int y = 1; y <= n; y++) matched[match[y]] = 1;
    int q[201], size = 0;
    for (int x = 1; x <= n; x++)
        if (!matched[x]) leftDone[x] = 1, q[size++] = x;
    for (int h = 0; h < size; h++)
        for (int y = 1; y <= n; y++)
            if (later[q[h]][y] && !rightDone[y]) {
                rightDone[y] = 1;
                int z = match[y];
                if (z && !leftDone[z]) leftDone[z] = 1, q[size++] = z;
            }
    int count = 0;
    for (int v = 1; v <= n; v++)
        if (leftDone[v] && !rightDone[v]) group[count++] = v;
    return count;
}

int main(void) {
    int n, m, group[201];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* rules = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &rules[i]);
    int size = largest_group(n, m, rules, group);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf(i ? " %d" : "%d", group[i]);
    printf("\n");
    return 0;
}
