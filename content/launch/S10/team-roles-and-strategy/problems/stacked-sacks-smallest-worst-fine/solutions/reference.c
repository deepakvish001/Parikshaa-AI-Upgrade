#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long due;
    int lot;
} Item;

static int by_due(const void* x, const void* y) {
    const Item* a = x;
    const Item* b = y;
    return (a->due > b->due) - (a->due < b->due);
}

/* d, c, w belong to the lots; rule k says lot u[k] is weighed before lot v[k]. Returns the smallest worst fine. */
long long least_worst_fine(int n, const int* d, const int* c, const int* w, int m, const int* u, const int* v) {
    int* head = malloc(n * sizeof(int));
    int* nxt = malloc((m + 1) * sizeof(int));
    long long* due = malloc(n * sizeof(long long));
    Item* order = malloc(n * sizeof(Item));
    long long total = 0;
    int heaviest = 0;
    for (int i = 0; i < n; i++) {
        head[i] = -1;
        total += d[i];
        if (w[i] > heaviest) heaviest = w[i];
    }
    for (int k = 0; k < m; k++) {
        nxt[k] = head[u[k]];
        head[u[k]] = k;
    }
    long long low = 0, high = heaviest * total;
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) due[i] = c[i] + mid / w[i];
        for (int i = n - 1; i >= 0; i--)
            for (int k = head[i]; k >= 0; k = nxt[k])
                if (due[v[k]] - d[v[k]] < due[i]) due[i] = due[v[k]] - d[v[k]];
        for (int i = 0; i < n; i++) {
            order[i].due = due[i];
            order[i].lot = i;
        }
        qsort(order, n, sizeof(Item), by_due);
        long long clock = 0;
        int fits = 1;
        for (int k = 0; k < n && fits; k++) {
            clock += d[order[k].lot];
            if (clock > order[k].due) fits = 0;
        }
        if (fits) high = mid;
        else low = mid + 1;
    }
    free(head);
    free(nxt);
    free(due);
    free(order);
    return low;
}

int main(void) {
    static int d[20005], c[20005], w[20005], u[30005], v[30005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int k = 0; k < m; k++) {
        scanf("%d %d", &u[k], &v[k]);
        u[k]--;
        v[k]--;
    }
    printf("%lld\n", least_worst_fine(n, d, c, w, m, u, v));
    return 0;
}
