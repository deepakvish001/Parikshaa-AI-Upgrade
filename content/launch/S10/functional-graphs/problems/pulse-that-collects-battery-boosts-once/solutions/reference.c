#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to, w, b are for transformers 1..n. Writes lines[t] and stop[t] for every test (ss[t], es[t]). */
void run_pulses(int n, const int* to, const int* w, const int* b, int q, const int* ss, const long long* es,
                long long* lines, int* stop) {
    enum { L = 15 };
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* loop_len = (int*)calloc(n + 1, sizeof(int));
    int* reach = (int*)calloc(n + 1, sizeof(int));
    long long* loop_cost = (long long*)calloc(n + 1, sizeof(long long));
    int size = 0;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int head = 0; head < size; head++) {
        int up = to[order[head]];
        if (--waiting[up] == 0) order[size++] = up;
    }
    for (int s = 1; s <= n; s++) {
        if (waiting[s] == 0 || loop_len[s] > 0) continue;
        int len = 1;
        long long cost = w[s];
        for (int x = to[s]; x != s; x = to[x]) {
            len++;
            cost += w[x];
        }
        int x = s;
        for (int i = 0; i < len; i++, x = to[x]) {
            loop_len[x] = reach[x] = len;
            loop_cost[x] = cost;
        }
    }
    for (int i = size - 1; i >= 0; i--) {
        int v = order[i], up = to[v];
        reach[v] = reach[up] + 1;
        loop_len[v] = loop_len[up];
        loop_cost[v] = loop_cost[up];
    }
    int *nxt = (int*)calloc(L * (n + 1), sizeof(int)), *total = (int*)calloc(L * (n + 1), sizeof(int));
    int *peak = (int*)calloc(L * (n + 1), sizeof(int)), *spend = (int*)calloc(L * (n + 1), sizeof(int));
    int m = n + 1;
    for (int i = 1; i <= n; i++) {
        nxt[i] = to[i];
        total[i] = peak[i] = w[i] - b[i];
        spend[i] = w[i];
    }
    for (int j = 1; j < L; j++)
        for (int i = 1; i <= n; i++) {
            int at = j * m + i, prev = at - m;
            int p = nxt[prev], other = (j - 1) * m + p;
            nxt[at] = nxt[other];
            total[at] = total[prev] + total[other];
            peak[at] = peak[prev] > total[prev] + peak[other] ? peak[prev] : total[prev] + peak[other];
            spend[at] = spend[prev] + spend[other];
        }
    for (int t = 0; t < q; t++) {
        int s = ss[t], x = s;
        long long e = es[t], used = 0, steps = 0;
        for (int j = L - 1; j >= 0; j--) {
            if (steps + (1 << j) <= reach[s] && used + peak[j * m + x] <= e) {
                used += total[j * m + x];
                steps += 1 << j;
                x = nxt[j * m + x];
            }
        }
        if (steps == reach[s]) {
            long long left = e - used;
            long long laps = left / loop_cost[s];
            left -= laps * loop_cost[s];
            steps += laps * loop_len[s];
            for (int j = L - 1; j >= 0; j--) {
                if (spend[j * m + x] <= left) {
                    left -= spend[j * m + x];
                    steps += 1 << j;
                    x = nxt[j * m + x];
                }
            }
        }
        lines[t] = steps;
        stop[t] = x;
    }
    free(waiting); free(order); free(loop_len); free(reach); free(loop_cost);
    free(nxt); free(total); free(peak); free(spend);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* b = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &b[i]);
    int* ss = (int*)calloc(q, sizeof(int));
    long long* es = (long long*)calloc(q, sizeof(long long));
    for (int t = 0; t < q; t++) scanf("%d %lld", &ss[t], &es[t]);
    long long* lines = (long long*)calloc(q, sizeof(long long));
    int* stop = (int*)calloc(q, sizeof(int));
    run_pulses(n, to, w, b, q, ss, es, lines, stop);
    for (int t = 0; t < q; t++) printf("%lld %d\n", lines[t], stop[t]);
    free(to); free(w); free(b); free(ss); free(es); free(lines); free(stop);
    return 0;
}
