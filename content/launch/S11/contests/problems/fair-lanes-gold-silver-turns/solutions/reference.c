#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_leader(int* leader, int x) {
    while (leader[x] != x) {
        leader[x] = leader[leader[x]];
        x = leader[x];
    }
    return x;
}
/* Writes the lane numbers in walking order and returns how many; returns 0 if there is no procession. */
int procession_route(int n, int m, const int* u, const int* v, const char* colour, int* order) {
    int* count = (int*)calloc(2 * (n + 1), sizeof(int));
    for (int i = 0; i < m; i++) {
        int c = colour[i] == 'G' ? 0 : 1;
        count[2 * u[i] + c]++;
        count[2 * v[i] + c]++;
    }
    for (int s = 1; s <= n; s++)
        if (count[2 * s] != count[2 * s + 1]) {
            free(count);
            return 0;
        }
    int* from = (int*)calloc(n + 2, sizeof(int));
    for (int s = 1; s <= n; s++) from[s + 1] = from[s] + count[2 * s];
    int* gold = (int*)malloc((m + 1) * sizeof(int));
    int* silver = (int*)malloc((m + 1) * sizeof(int));
    int* have = (int*)calloc(2 * (n + 1), sizeof(int));
    for (int i = 0; i < m; i++) {
        int c = colour[i] == 'G' ? 0 : 1;
        int* side = c == 0 ? gold : silver;
        side[from[u[i]] + have[2 * u[i] + c]++] = 2 * i;
        side[from[v[i]] + have[2 * v[i] + c]++] = 2 * i + 1;
    }
    int* leader = (int*)malloc(m * sizeof(int));
    int* mate = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < m; i++) leader[i] = i;
    for (int k = 0; k < from[n + 1]; k++) {
        int a = find_leader(leader, gold[k] >> 1);
        leader[a] = find_leader(leader, silver[k] >> 1);
    }
    int walks = 0;
    for (int i = 0; i < m; i++)
        if (find_leader(leader, i) == i) walks++;
    for (int s = 1; s <= n; s++) {
        int first = from[s];
        for (int k = first + 1; k < from[s + 1]; k++) {
            int a = find_leader(leader, gold[first] >> 1), b = find_leader(leader, gold[k] >> 1);
            if (a != b) {
                leader[a] = b;
                int t = silver[first];
                silver[first] = silver[k];
                silver[k] = t;
                walks--;
            }
        }
    }
    int made = 0;
    if (walks == 1) {
        for (int k = 0; k < from[n + 1]; k++) {
            mate[gold[k]] = silver[k];
            mate[silver[k]] = gold[k];
        }
        int end = 0;
        do {
            order[made++] = (end >> 1) + 1;
            end = mate[end ^ 1];
        } while (end != 0);
    }
    free(count);
    free(from);
    free(gold);
    free(silver);
    free(have);
    free(leader);
    free(mate);
    return made;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    char* colour = (char*)malloc(m);
    int* order = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++)
        if (scanf("%d %d %c", &u[i], &v[i], &colour[i]) != 3) return 0;
    int made = procession_route(n, m, u, v, colour, order);
    if (made == 0) printf("-1");
    for (int i = 0; i < made; i++) printf("%s%d", i ? " " : "", order[i]);
    printf("\n");
    free(u);
    free(v);
    free(colour);
    free(order);
    return 0;
}
