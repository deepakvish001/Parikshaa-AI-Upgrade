#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a section's numbers in a sorted growable array */
typedef struct {
    int* at;
    int size, room;
    int gap, times;
} Bag;

static void look(Bag* s, int g) {
    if (g < s->gap) {
        s->gap = g;
        s->times = 1;
    } else if (g == s->gap) {
        s->times++;
    }
}

static void pour(Bag* s, int x) {
    int lo = 0, hi = s->size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (s->at[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    if (lo < s->size) look(s, s->at[lo] - x);
    if (lo > 0) look(s, x - s->at[lo - 1]);
    if (s->size == s->room) {
        s->room = s->room * 2 + 1;
        s->at = (int*)realloc(s->at, s->room * sizeof(int));
    }
    memmove(s->at + lo + 1, s->at + lo, (s->size - lo) * sizeof(int));
    s->at[lo] = x;
    s->size++;
}

/* parent[i] and num[i] are for sections 1..n. Write d and k of section i into d[i - 1] and k[i - 1]. */
void closest_pairs(int n, const int* parent, const int* num, int* d, int* k) {
    Bag* bag = (Bag*)calloc(n + 1, sizeof(Bag));
    for (int v = 0; v <= n; v++) bag[v].gap = 2000000000;
    for (int v = n; v >= 1; v--) {
        pour(&bag[v], num[v]);
        d[v - 1] = bag[v].times ? bag[v].gap : 0;
        k[v - 1] = bag[v].times;
        if (v == 1) break;
        int p = parent[v];
        if (bag[v].size > bag[p].size) {
            Bag t = bag[v];
            bag[v] = bag[p];
            bag[p] = t;
        }
        for (int i = 0; i < bag[v].size; i++) pour(&bag[p], bag[v].at[i]);
        free(bag[v].at);
        bag[v].at = NULL;
    }
    free(bag[1].at);
    free(bag);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* num = (int*)calloc(n + 1, sizeof(int));
    int* d = (int*)calloc(n, sizeof(int));
    int* k = (int*)calloc(n, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &num[i]);
    closest_pairs(n, parent, num, d, k);
    for (int i = 0; i < n; i++) printf("%d %d\n", d[i], k[i]);
    return 0;
}
