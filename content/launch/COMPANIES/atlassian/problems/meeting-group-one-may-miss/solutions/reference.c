#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *par_, *dep_, *head_;
static int common_(int a, int b) {
    if (a == 0 || b == 0) return a + b;
    while (head_[a] != head_[b]) {
        if (dep_[head_[a]] > dep_[head_[b]]) a = par_[head_[a]];
        else b = par_[head_[b]];
    }
    return dep_[a] < dep_[b] ? a : b;
}
/* Team t is members[start[t]] .. members[start[t + 1] - 1]. Write one group per team into answers. */
void home_groups(int n, int* parent, int q, const int* start, const int* members, int* answers) {
    par_ = parent;
    dep_ = (int*)calloc(n + 1, sizeof(int));
    head_ = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) dep_[i] = dep_[parent[i]] + 1;
    for (int i = 1; i <= n; i++) size[i] = 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        size[p] += size[i];
        if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
    }
    for (int i = 1; i <= n; i++) head_[i] = (i > 1 && heavy[parent[i]] == i) ? head_[parent[i]] : i;
    for (int t = 0; t < q; t++) {
        const int* team = members + start[t];
        int k = start[t + 1] - start[t];
        int* after = (int*)calloc(k + 1, sizeof(int));
        for (int i = k - 1; i >= 0; i--) after[i] = common_(team[i], after[i + 1]);
        int before = 0, best = 0;
        for (int i = 0; i < k; i++) {
            int group = common_(before, after[i + 1]);
            if (best == 0 || dep_[group] > dep_[best] || (dep_[group] == dep_[best] && group < best)) best = group;
            before = common_(before, team[i]);
        }
        answers[t] = best;
        free(after);
    }
    free(size);
    free(heavy);
    free(dep_);
    free(head_);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int* start = (int*)calloc(q + 1, sizeof(int));
    int* members = (int*)malloc(60005 * sizeof(int));
    for (int t = 0; t < q; t++) {
        int k;
        scanf("%d", &k);
        start[t + 1] = start[t] + k;
        for (int i = start[t]; i < start[t + 1]; i++) scanf("%d", &members[i]);
    }
    int* answers = (int*)calloc(q, sizeof(int));
    home_groups(n, parent, q, start, members, answers);
    for (int t = 0; t < q; t++) printf("%d\n", answers[t]);
    free(parent);
    free(start);
    free(members);
    free(answers);
    return 0;
}
