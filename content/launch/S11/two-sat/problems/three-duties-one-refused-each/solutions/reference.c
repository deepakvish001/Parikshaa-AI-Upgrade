#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Component number of every node; a component is numbered after all the ones it reaches. */
void components(int nodes, int m, const int* tail, const int* head, int* comp) {
    int* start = (int*)calloc(nodes + 1, sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    int* edge = (int*)malloc((nodes + 1) * sizeof(int));
    int* seen = (int*)calloc(nodes, sizeof(int));
    int* low = (int*)calloc(nodes, sizeof(int));
    int* held = (int*)malloc(nodes * sizeof(int));
    int* work = (int*)malloc(nodes * sizeof(int));
    for (int e = 0; e < m; e++) start[tail[e] + 1]++;
    for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
    for (int u = 0; u < nodes; u++) edge[u] = start[u];
    for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
    for (int u = 0; u < nodes; u++) {
        edge[u] = start[u];
        comp[u] = -1;
    }
    int timer = 0, parts = 0, kept = 0;
    for (int root = 0; root < nodes; root++) {
        if (seen[root]) continue;
        int depth = 0;
        work[depth++] = root;
        while (depth > 0) {
            int u = work[depth - 1];
            if (!seen[u]) {
                seen[u] = low[u] = ++timer;
                held[kept++] = u;
            }
            if (edge[u] < start[u + 1]) {
                int v = to[edge[u]++];
                if (!seen[v]) work[depth++] = v;
                else if (comp[v] < 0 && seen[v] < low[u]) low[u] = seen[v];
                continue;
            }
            depth--;
            if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
            if (low[u] == seen[u]) {
                int w;
                do {
                    w = held[--kept];
                    comp[w] = parts;
                } while (w != u);
                parts++;
            }
        }
    }
    free(start);
    free(to);
    free(edge);
    free(seen);
    free(low);
    free(held);
    free(work);
}

/* rules holds m triples a b k, people numbered from 1. Write the duties into plan and return 1, or return 0 if there is no plan. */
int duty_plan(int n, const char* blocked, int m, const int* rules, char* plan) {
    int* tail = (int*)malloc((m * 12 + 1) * sizeof(int));
    int* head = (int*)malloc((m * 12 + 1) * sizeof(int));
    int* comp = (int*)malloc(2 * n * sizeof(int));
    int e = 0;
    for (int i = 0; i < m; i++) {
        int a = rules[3 * i] - 1, b = rules[3 * i + 1] - 1;
        const char* mine_a = blocked[a] == 'L' ? "SC" : blocked[a] == 'S' ? "LC" : "LS";
        const char* mine_b = blocked[b] == 'L' ? "SC" : blocked[b] == 'S' ? "LC" : "LS";
        for (int d = 0; d < 3; d++) {
            char duty = "LSC"[d];
            int x = mine_a[0] == duty ? 2 * a : mine_a[1] == duty ? 2 * a + 1 : -1;
            int y = mine_b[0] == duty ? 2 * b : mine_b[1] == duty ? 2 * b + 1 : -1;
            if (rules[3 * i + 2] == 1) {
                for (int side = 0; side < 2; side++) {
                    int p = side ? y : x, q = side ? x : y;
                    if (p >= 0 && q >= 0) {
                        tail[e] = p;
                        head[e++] = q;
                        tail[e] = q ^ 1;
                        head[e++] = p ^ 1;
                    } else if (p >= 0) {
                        tail[e] = p;
                        head[e++] = p ^ 1;
                    }
                }
            } else if (x >= 0 && y >= 0) {
                tail[e] = x;
                head[e++] = y ^ 1;
                tail[e] = y;
                head[e++] = x ^ 1;
            }
        }
    }
    components(2 * n, e, tail, head, comp);
    int ok = 1;
    for (int i = 0; i < n && ok; i++) {
        const char* mine = blocked[i] == 'L' ? "SC" : blocked[i] == 'S' ? "LC" : "LS";
        if (comp[2 * i] == comp[2 * i + 1]) ok = 0;
        else plan[i] = mine[comp[2 * i] < comp[2 * i + 1] ? 0 : 1];
    }
    plan[n] = '\0';
    free(tail);
    free(head);
    free(comp);
    return ok;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* blocked = (char*)malloc(n + 1);
    char* plan = (char*)malloc(n + 1);
    int* rules = (int*)malloc((3 * m + 1) * sizeof(int));
    if (scanf("%s", blocked) != 1) return 0;
    for (int i = 0; i < 3 * m; i++) scanf("%d", &rules[i]);
    puts(duty_plan(n, blocked, m, rules, plan) ? plan : "NO");
    free(blocked);
    free(plan);
    free(rules);
    return 0;
}
