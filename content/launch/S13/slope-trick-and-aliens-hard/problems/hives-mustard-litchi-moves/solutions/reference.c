#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long* v;
    int n;
} List;

/* list[a][b]: first place a, last place b; index m means 2 * m moves (2 * m + 1 if a != b) */
typedef struct {
    List list[2][2];
} Table;

static List make_list(int n) {
    List x;
    x.v = (long long*)malloc((n + 1) * sizeof(long long));
    x.n = n;
    return x;
}

/* Both lists are concave: the best sum for every total index. */
static List join(List x, List y) {
    if (x.n == 0 || y.n == 0) return make_list(0);
    List out = make_list(x.n + y.n - 1);
    int i = 0, j = 0;
    out.v[0] = x.v[0] + y.v[0];
    while (i + j + 1 < out.n) {
        if (j + 1 == y.n || (i + 1 < x.n && x.v[i + 1] - x.v[i] >= y.v[j + 1] - y.v[j])) i++;
        else j++;
        out.v[i + j] = x.v[i] + y.v[j];
    }
    return out;
}

/* The larger value at every index; y starts `shift` places later. */
static List better(List x, List y, int shift) {
    int late = y.n == 0 ? 0 : y.n + shift;
    List out = make_list(x.n > late ? x.n : late);
    for (int i = 0; i < out.n; i++) out.v[i] = i < x.n ? x.v[i] : -1;
    for (int i = 0; i < y.n; i++)
        if (y.v[i] > out.v[i + shift]) out.v[i + shift] = y.v[i];
    return out;
}

static void drop(Table* t) {
    for (int a = 0; a < 2; a++)
        for (int b = 0; b < 2; b++) free(t->list[a][b].v);
}

static Table solve(int l, int r, const int* mustard, const int* litchi) {
    Table best;
    if (r - l == 1) {
        for (int a = 0; a < 2; a++)
            for (int b = 0; b < 2; b++) best.list[a][b] = make_list(a == b);
        best.list[0][0].v[0] = mustard[l];
        best.list[1][1].v[0] = litchi[l];
        return best;
    }
    int mid = (l + r) / 2;
    Table first = solve(l, mid, mustard, litchi), second = solve(mid, r, mustard, litchi), after;
    /* after[c][b]: the second half, when the hives stood at place c just before it */
    for (int c = 0; c < 2; c++)
        for (int b = 0; b < 2; b++) after.list[c][b] = better(second.list[c][b], second.list[1 - c][b], c == b);
    for (int a = 0; a < 2; a++)
        for (int b = 0; b < 2; b++) {
            List x = join(first.list[a][b], after.list[b][b]), y = join(first.list[a][1 - b], after.list[1 - b][b]);
            best.list[a][b] = better(x, y, a == b);
            free(x.v);
            free(y.v);
        }
    drop(&first);
    drop(&second);
    drop(&after);
    return best;
}

/* Writes the best incomes for 0, 1, ..., n - 1 moves into answer. */
void all_moves(int n, const int* mustard, const int* litchi, long long* answer) {
    Table best = solve(0, n, mustard, litchi);
    for (int k = 0; k < n; k++) {
        answer[k] = 0;
        for (int a = 0; a < 2; a++) {
            List list = best.list[a][a ^ (k % 2)];
            if (k / 2 < list.n && list.v[k / 2] > answer[k]) answer[k] = list.v[k / 2];
        }
    }
    drop(&best);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* mustard = (int*)malloc(n * sizeof(int));
    int* litchi = (int*)malloc(n * sizeof(int));
    long long* answer = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &mustard[i]);
    for (int i = 0; i < n; i++) scanf("%d", &litchi[i]);
    all_moves(n, mustard, litchi, answer);
    for (int k = 0; k < n; k++) printf("%lld%c", answer[k], k + 1 < n ? ' ' : '\n');
    free(mustard);
    free(litchi);
    free(answer);
    return 0;
}
