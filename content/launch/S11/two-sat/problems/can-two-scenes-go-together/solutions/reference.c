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

static int forces(const unsigned long long* reach, int words, const int* comp, int u, int v) {
    return (reach[(size_t)comp[u] * words + comp[v] / 64] >> (comp[v] % 64)) & 1ULL;
}

/* rows hold a p b r: scene a in place p (0 indoor, 1 outdoor), scene b in place r. Write q letters Y or N into answers. */
void which_wishes_work(int n, int m, const int* notes, int q, const int* asks, char* answers) {
    int edges = 2 * m;
    int* tail = (int*)malloc((edges + 1) * sizeof(int));
    int* head = (int*)malloc((edges + 1) * sizeof(int));
    int e = 0;
    for (int i = 0; i < m; i++) {
        int p = 2 * notes[4 * i] - 2 + notes[4 * i + 1], r = 2 * notes[4 * i + 2] - 2 + notes[4 * i + 3];
        tail[e] = p ^ 1;
        head[e++] = r;
        tail[e] = r ^ 1;
        head[e++] = p;
    }
    int* comp = (int*)malloc(2 * n * sizeof(int));
    components(2 * n, edges, tail, head, comp);
    int parts = 0, possible = 1;
    for (int v = 0; v < 2 * n; v++)
        if (comp[v] + 1 > parts) parts = comp[v] + 1;
    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) possible = 0;
    int words = (parts + 63) / 64;
    int* first = (int*)malloc(parts * sizeof(int));
    int* next = (int*)malloc((edges + 1) * sizeof(int));
    for (int c = 0; c < parts; c++) first[c] = -1;
    for (e = 0; e < edges; e++) {
        int c = comp[tail[e]];
        next[e] = first[c];
        first[c] = e;
    }
    unsigned long long* reach = (unsigned long long*)calloc((size_t)parts * words, sizeof(unsigned long long));
    for (int c = 0; c < parts; c++) {
        reach[(size_t)c * words + c / 64] |= 1ULL << (c % 64);
        for (e = first[c]; e >= 0; e = next[e]) {
            int d = comp[head[e]];
            for (int w = 0; w < words; w++) reach[(size_t)c * words + w] |= reach[(size_t)d * words + w];
        }
    }
    for (int i = 0; i < q; i++) {
        int p = 2 * asks[4 * i] - 2 + asks[4 * i + 1], r = 2 * asks[4 * i + 2] - 2 + asks[4 * i + 3];
        int clash = !possible || forces(reach, words, comp, p, p ^ 1) || forces(reach, words, comp, r, r ^ 1) || forces(reach, words, comp, p, r ^ 1);
        answers[i] = clash ? 'N' : 'Y';
    }
    answers[q] = '\0';
    free(tail);
    free(head);
    free(comp);
    free(first);
    free(next);
    free(reach);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* rows = (int*)malloc(4 * (m + q) * sizeof(int));
    for (int i = 0; i < m + q; i++) {
        char x, y;
        if (scanf("%d %c %d %c", &rows[4 * i], &x, &rows[4 * i + 2], &y) != 4) return 0;
        rows[4 * i + 1] = x == 'O';
        rows[4 * i + 3] = y == 'O';
    }
    char* answers = (char*)malloc(q + 1);
    which_wishes_work(n, m, rows, q, rows + 4 * m, answers);
    puts(answers);
    free(rows);
    free(answers);
    return 0;
}
