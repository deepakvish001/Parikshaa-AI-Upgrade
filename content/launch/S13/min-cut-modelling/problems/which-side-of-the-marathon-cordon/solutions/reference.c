#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int n, used;
    int *first, *next, *to, *level, *at, *line, *path;
    long long* cap;
} Flow;

Flow flow_new(int n, int edges) {
    Flow f;
    f.n = n;
    f.used = 0;
    f.first = (int*)malloc(n * sizeof(int));
    f.level = (int*)malloc(n * sizeof(int));
    f.at = (int*)malloc(n * sizeof(int));
    f.line = (int*)malloc(n * sizeof(int));
    f.path = (int*)malloc(n * sizeof(int));
    f.next = (int*)malloc((2 * edges + 1) * sizeof(int));
    f.to = (int*)malloc((2 * edges + 1) * sizeof(int));
    f.cap = (long long*)malloc((2 * edges + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) f.first[i] = -1;
    return f;
}

void flow_free(Flow* f) {
    free(f->first);
    free(f->level);
    free(f->at);
    free(f->line);
    free(f->path);
    free(f->next);
    free(f->to);
    free(f->cap);
}

void flow_half(Flow* f, int u, int v, long long c) {
    f->to[f->used] = v;
    f->cap[f->used] = c;
    f->next[f->used] = f->first[u];
    f->first[u] = f->used++;
}

void flow_add(Flow* f, int u, int v, long long c, long long back) {
    flow_half(f, u, v, c);
    flow_half(f, v, u, back);
}

long long flow_run(Flow* f, int s, int t) {
    long long total = 0;
    int *level = f->level, *at = f->at, *line = f->line, *path = f->path, *to = f->to;
    long long* cap = f->cap;
    while (1) {
        for (int i = 0; i < f->n; i++) {
            level[i] = -1;
            at[i] = f->first[i];
        }
        level[s] = 0;
        line[0] = s;
        int tail = 1;
        for (int i = 0; i < tail && level[t] < 0; i++) {
            int u = line[i];
            for (int e = f->first[u]; e != -1; e = f->next[e]) {
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[u] + 1;
                    line[tail++] = to[e];
                }
            }
        }
        if (level[t] < 0) return total;
        int len = 0, u = s;
        while (1) {
            if (u == t) {
                long long push = cap[path[0]];
                for (int i = 1; i < len; i++) if (cap[path[i]] < push) push = cap[path[i]];
                total += push;
                int cut = 0;
                for (int i = len - 1; i >= 0; i--) {
                    cap[path[i]] -= push;
                    cap[path[i] ^ 1] += push;
                    if (cap[path[i]] == 0) cut = i;
                }
                u = to[path[cut] ^ 1];
                len = cut;
                continue;
            }
            int e = at[u];
            while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = f->next[e];
            at[u] = e;
            if (e != -1) {
                path[len++] = e;
                u = to[e];
            } else if (len == 0) {
                break;
            } else {
                level[u] = -1;
                u = to[path[--len] ^ 1];
            }
        }
    }
}

/* roads[i] is {u, v, c}, questions[i] is {u, v}. Writes "ALWAYS", "SOMETIMES" or "NEVER" to verdict[i]. */
void cordon_questions(int n, int m, int (*roads)[3], int q, int (*questions)[2], const char** verdict) {
    Flow flow = flow_new(n + 1, m);
    for (int i = 0; i < m; i++) flow_add(&flow, roads[i][0], roads[i][1], roads[i][2], 0);
    flow_run(&flow, 1, n);
    int w = n + 1;
    char* reach = (char*)calloc(w * w, 1);
    int* todo = (int*)malloc(w * sizeof(int));
    for (int start = 1; start <= n; start++) {
        char* seen = reach + start * w;
        seen[start] = 1;
        int top = 0;
        todo[top++] = start;
        while (top > 0) {
            int u = todo[--top];
            for (int e = flow.first[u]; e != -1; e = flow.next[e]) {
                if (flow.cap[e] > 0 && !seen[flow.to[e]]) {
                    seen[flow.to[e]] = 1;
                    todo[top++] = flow.to[e];
                }
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int u = questions[i][0], v = questions[i][1];
        int never = reach[u * w + v] || reach[w + v] || reach[u * w + n];
        int always = reach[w + u] && reach[v * w + n];
        verdict[i] = never ? "NEVER" : always ? "ALWAYS" : "SOMETIMES";
    }
    free(reach);
    free(todo);
    flow_free(&flow);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int(*roads)[3] = malloc((m + 1) * sizeof(*roads));
    for (int i = 0; i < m; i++) for (int k = 0; k < 3; k++) scanf("%d", &roads[i][k]);
    int(*questions)[2] = malloc((q + 1) * sizeof(*questions));
    for (int i = 0; i < q; i++) for (int k = 0; k < 2; k++) scanf("%d", &questions[i][k]);
    const char** verdict = (const char**)malloc((q + 1) * sizeof(char*));
    cordon_questions(n, m, roads, q, questions, verdict);
    for (int i = 0; i < q; i++) puts(verdict[i]);
    free(roads);
    free(questions);
    free(verdict);
    return 0;
}
