#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i joins u[i] and v[i], strength w[i]. Write n - 1 answers to answers. */
void best_with_road(int n, const int* u, const int* v, const int* w, long long* answers) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc(2 * n * sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    int* road = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        nxt[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        nxt[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    order[0] = 1;
    int size = 1;
    for (int k = 0; k < size; k++) {
        int x = order[k];
        for (int a = head[x]; a >= 0; a = nxt[a]) {
            int i = a / 2;
            int y = a % 2 ? u[i] : v[i];
            if (y != par[x]) {
                par[y] = x;
                road[y] = i;
                order[size++] = y;
            }
        }
    }
    long long* fr = calloc(n + 1, sizeof(long long));
    long long* full = calloc(n + 1, sizeof(long long));
    long long* top = calloc(n + 1, sizeof(long long));
    long long* second = calloc(n + 1, sizeof(long long));
    long long* gain = calloc(n + 1, sizeof(long long));
    for (int k = n - 1; k > 0; k--) {
        int x = order[k], p = par[x];
        full[x] = fr[x] + top[x];
        gain[x] = w[road[x]] + fr[x] - full[x];
        fr[p] += full[x];
        if (gain[x] > top[p]) {
            second[p] = top[p];
            top[p] = gain[x];
        } else if (gain[x] > second[p]) {
            second[p] = gain[x];
        }
    }
    long long* above = calloc(n + 1, sizeof(long long));
    long long* above_gain = calloc(n + 1, sizeof(long long));
    for (int k = 1; k < n; k++) {
        int x = order[k], p = par[x];
        long long rest = fr[p] + above[p] - full[x];
        long long other = gain[x] == top[p] ? second[p] : top[p];
        above[x] = rest + (other > above_gain[p] ? other : above_gain[p]);
        above_gain[x] = w[road[x]] + rest - above[x];
        answers[road[x]] = w[road[x]] + fr[x] + rest;
    }
    free(head); free(nxt); free(par); free(road); free(order);
    free(fr); free(full); free(top); free(second); free(gain); free(above); free(above_gain);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = malloc(n * sizeof(int));
    int* v = malloc(n * sizeof(int));
    int* w = malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long* answers = calloc(n, sizeof(long long));
    best_with_road(n, u, v, w, answers);
    for (int i = 0; i < n - 1; i++) printf("%lld%c", answers[i], i + 2 < n ? ' ' : '\n');
    free(u); free(v); free(w); free(answers);
    return 0;
}
