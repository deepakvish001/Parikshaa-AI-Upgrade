#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Leftist heaps, largest gain on top; more[x] still has to be added to everything below x. */
static long long gain_of[60005], more[60005];
static int left_of[60005], right_of[60005], rank_of[60005];

static void settle(int x) {
    int a = left_of[x], b = right_of[x];
    if (a) gain_of[a] += more[x], more[a] += more[x];
    if (b) gain_of[b] += more[x], more[b] += more[x];
    more[x] = 0;
}

static int join(int x, int y) {
    if (!x || !y) return x + y;
    if (gain_of[y] > gain_of[x]) {
        int other = x;
        x = y;
        y = other;
    }
    settle(x);
    right_of[x] = join(right_of[x], y);
    if (rank_of[left_of[x]] < rank_of[right_of[x]]) {
        int other = left_of[x];
        left_of[x] = right_of[x];
        right_of[x] = other;
    }
    rank_of[x] = rank_of[right_of[x]] + 1;
    return x;
}

static int without_top(int x) {
    settle(x);
    return join(left_of[x], right_of[x]);
}

/* Arrays are 1-based (places 0 and 1 are not used). The shares of the lane to v are
   share[first[v]], ..., share[first[v + 1] - 1]. Write the m numbers to answers. */
void best_harvest(int n, int m, const int* parent, const int* toll, const int* first, const int* share,
                  long long* answers) {
    int* root = (int*)calloc(n + 1, sizeof(int));
    char* seen = (char*)calloc(n + 1, 1);
    long long* forever = (long long*)calloc(n + 1, sizeof(long long)); /* the gain of every later picker */
    int nodes = 0;
    for (int v = n; v >= 2; v--) {
        int from = nodes + 1;
        for (int i = first[v]; i < first[v + 1]; i++) {
            long long gain = forever[v];
            if (root[v] && gain_of[root[v]] > gain) {
                gain = gain_of[root[v]];
                root[v] = without_top(root[v]);
            }
            nodes++;
            gain_of[nodes] = gain + share[i];
            rank_of[nodes] = 1;
        }
        for (int x = from; x <= nodes; x++) root[v] = join(root[v], x);
        if (root[v]) {
            gain_of[root[v]] -= toll[v];
            more[root[v]] -= toll[v];
        }
        forever[v] -= toll[v];
        int up = parent[v];
        root[up] = join(root[up], root[v]);
        if (!seen[up] || forever[v] > forever[up]) forever[up] = forever[v];
        seen[up] = 1;
    }
    long long total = 0;
    for (int k = 0; k < m; k++) {
        if (root[1] && gain_of[root[1]] > forever[1]) {
            total += gain_of[root[1]];
            root[1] = without_top(root[1]);
        } else {
            total += forever[1];
        }
        answers[k] = total;
    }
    free(root);
    free(seen);
    free(forever);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* parent = (int*)calloc(n + 2, sizeof(int));
    int* toll = (int*)calloc(n + 2, sizeof(int));
    int* first = (int*)calloc(n + 2, sizeof(int));
    int* share = (int*)calloc(60005, sizeof(int));
    int used = 0;
    for (int v = 2; v <= n; v++) {
        int t;
        scanf("%d %d %d", &parent[v], &toll[v], &t);
        first[v] = used;
        for (int i = 0; i < t; i++) scanf("%d", &share[used++]);
    }
    first[n + 1] = used;
    long long* answers = (long long*)malloc(m * sizeof(long long));
    best_harvest(n, m, parent, toll, first, share, answers);
    for (int k = 0; k < m; k++) printf("%lld%c", answers[k], k + 1 < m ? ' ' : '\n');
    free(parent);
    free(toll);
    free(first);
    free(share);
    free(answers);
    return 0;
}
