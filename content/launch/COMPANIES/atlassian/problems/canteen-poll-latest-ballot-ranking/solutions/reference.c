#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int voter, c, at, previous;
    int dish[3];
} Ballot;

static int count[10001][3];
static int when_[10001];

static int by_voter(const void* a, const void* b) {
    const Ballot* x = *(Ballot* const*)a;
    const Ballot* y = *(Ballot* const*)b;
    if (x->voter != y->voter) return x->voter < y->voter ? -1 : 1;
    return x->at - y->at;
}

static int by_rank(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    for (int p = 0; p < 3; p++)
        if (count[x][p] != count[y][p]) return count[y][p] - count[x][p];
    if (when_[x] != when_[y]) return when_[x] - when_[y];
    return x - y;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    Ballot* b = (Ballot*)calloc(n, sizeof(Ballot));
    Ballot** sorted = (Ballot**)malloc(n * sizeof(Ballot*));
    for (int t = 0; t < n; t++) {
        scanf("%d %d", &b[t].voter, &b[t].c);
        for (int p = 0; p < b[t].c; p++) scanf("%d", &b[t].dish[p]);
        b[t].at = t;
        b[t].previous = -1;
        sorted[t] = &b[t];
    }
    qsort(sorted, n, sizeof(Ballot*), by_voter);
    for (int i = 1; i < n; i++)
        if (sorted[i]->voter == sorted[i - 1]->voter) sorted[i]->previous = sorted[i - 1]->at;
    for (int t = 0; t < n; t++) {
        Ballot none = {0};
        Ballot* old = b[t].previous < 0 ? &none : &b[b[t].previous];
        int touched[6], k = 0, before[6][3];
        for (int p = 0; p < old->c; p++) touched[k++] = old->dish[p];
        for (int p = 0; p < b[t].c; p++) touched[k++] = b[t].dish[p];
        for (int i = 0; i < k; i++) memcpy(before[i], count[touched[i]], sizeof(before[i]));
        for (int p = 0; p < old->c; p++) count[old->dish[p]][p]--;
        for (int p = 0; p < b[t].c; p++) count[b[t].dish[p]][p]++;
        for (int i = 0; i < k; i++)
            if (memcmp(before[i], count[touched[i]], sizeof(before[i])) != 0) when_[touched[i]] = t + 1;
    }
    int* order = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) order[i] = i + 1;
    qsort(order, m, sizeof(int), by_rank);
    for (int i = 0; i < m; i++) printf("%s%d", i ? " " : "", order[i]);
    printf("\n");
    free(b);
    free(sorted);
    free(order);
    return 0;
}
