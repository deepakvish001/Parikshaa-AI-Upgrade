#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[900000][10];
static char real_start[900000], used_rule[900000];
static int nodes = 1;

static int step_down(int node, int digit) {
    if (!child[node][digit]) child[node][digit] = nodes++;
    return child[node][digit];
}
/* Return the fewest rules, or -1. */
int fewest_rules(int b, char spam[][24], int g, char good[][24], int m) {
    for (int i = 0; i < g; i++) {
        int node = 0;
        for (int j = 0; good[i][j]; j++) {
            node = step_down(node, good[i][j] - '0');
            real_start[node] = 1;
        }
    }
    int count = 0;
    for (int i = 0; i < b; i++) {
        int node = 0, found = 0;
        for (int j = 0; spam[i][j]; j++) {
            node = step_down(node, spam[i][j] - '0');
            if (j + 1 >= m && !real_start[node]) {
                found = 1;
                break;
            }
        }
        if (!found) return -1;
        if (!used_rule[node]) {
            used_rule[node] = 1;
            count++;
        }
    }
    return count;
}

int main(void) {
    int b, g, m;
    if (scanf("%d %d %d", &b, &g, &m) != 3) return 0;
    char (*spam)[24] = malloc((b + 1) * sizeof *spam);
    char (*good)[24] = malloc((g + 1) * sizeof *good);
    for (int i = 0; i < b; i++) scanf("%23s", spam[i]);
    for (int i = 0; i < g; i++) scanf("%23s", good[i]);
    printf("%d\n", fewest_rules(b, spam, g, good, m));
    free(spam);
    free(good);
    return 0;
}
