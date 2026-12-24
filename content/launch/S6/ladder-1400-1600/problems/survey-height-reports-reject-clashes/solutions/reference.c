#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* parent, long long* above, int* path, int x) {
    int size = 0;
    while (parent[x] != x) {
        path[size++] = x;
        x = parent[x];
    }
    long long total = 0;
    while (size > 0) {
        int v = path[--size];
        total += above[v];
        above[v] = total;
        parent[v] = x;
    }
    return x;
}
/* lines[4*i..4*i+3] is 1 a b d or 2 a b 0. Writes the output lines and returns how many there are. */
int height_reports(int n, int q, const int* lines, char (*out)[24]) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* path = (int*)malloc((n + 1) * sizeof(int));
    long long* above = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) parent[i] = i;
    int count_out = 0, thrown = 0;
    for (int i = 0; i < q; i++) {
        int kind = lines[4 * i], a = lines[4 * i + 1], b = lines[4 * i + 2], d = lines[4 * i + 3];
        int ra = find_root(parent, above, path, a);
        int rb = find_root(parent, above, path, b);
        if (kind == 2) {
            if (ra == rb) sprintf(out[count_out++], "%lld", above[b] - above[a]);
            else sprintf(out[count_out++], "unknown");
        } else if (ra != rb) {
            parent[rb] = ra;
            above[rb] = above[a] + d - above[b];
        } else if (above[b] - above[a] != d) {
            thrown++;
        }
    }
    sprintf(out[count_out++], "%d", thrown);
    free(parent);
    free(path);
    free(above);
    return count_out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* lines = (int*)calloc(4 * q, sizeof(int));
    char(*out)[24] = malloc((q + 1) * sizeof(*out));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &lines[4 * i], &lines[4 * i + 1], &lines[4 * i + 2]);
        if (lines[4 * i] == 1) scanf("%d", &lines[4 * i + 3]);
    }
    int total = height_reports(n, q, lines, out);
    for (int i = 0; i < total; i++) puts(out[i]);
    return 0;
}
