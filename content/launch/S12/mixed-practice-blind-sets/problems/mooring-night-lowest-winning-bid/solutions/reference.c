#include <limits.h>

static const int* offer;

static int by_offer(const void* x, const void* y) {
    int p = offer[*(const int*)x], q = offer[*(const int*)y];
    return (p < q) - (p > q);
}

/* d[i] and v[i] belong to boat i, 0-indexed. Writes the borders to result. */
void lowest_bids(int n, const int* d, const int* v, int* result) {
    int* cap = (int*)calloc(n + 1, sizeof(int));
    int* free_night = (int*)calloc(n + 1, sizeof(int));
    int* count = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* cheapest = (int*)calloc(n + 1, sizeof(int));
    int* first_full = (int*)calloc(n + 1, sizeof(int));
    int* reach = (int*)calloc(n + 1, sizeof(int));
    char* taken = (char*)calloc(n + 1, 1);
    char* full = (char*)calloc(n + 1, 1);
    for (int i = 0; i < n; i++) cap[i] = d[i] < n ? d[i] : n, order[i] = i;
    for (int t = 0; t <= n; t++) free_night[t] = t, low[t] = INT_MAX;
    offer = v;
    qsort(order, n, sizeof(int), by_offer);
    for (int place = 0; place < n; place++) {
        int i = order[place], night = cap[i];
        while (free_night[night] != night) {
            free_night[night] = free_night[free_night[night]];
            night = free_night[night];
        }
        if (night) {
            free_night[night] = night - 1;
            taken[i] = 1;
            count[cap[i]]++;
            low[cap[i]] = v[i];
        }
    }
    int seen = 0, small = INT_MAX;
    for (int t = 1; t <= n; t++) {
        seen += count[t];
        if (low[t] < small) small = low[t];
        full[t] = seen == t;
        cheapest[t] = small;
    }
    int nearest = 0;
    for (int t = n; t > 0; t--) {
        if (full[t]) nearest = t;
        first_full[t] = nearest;
    }
    for (int i = 0; i < n; i++)
        if (!taken[i] && v[i] > reach[first_full[cap[i]]]) reach[first_full[cap[i]]] = v[i];
    for (int t = n - 1; t > 0; t--)
        if (reach[t + 1] > reach[t]) reach[t] = reach[t + 1];
    for (int i = 0; i < n; i++) result[i] = taken[i] ? reach[cap[i]] : cheapest[first_full[cap[i]]];
    free(cap); free(free_night); free(count); free(low); free(order);
    free(cheapest); free(first_full); free(reach); free(taken); free(full);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* result = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &d[i]) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &v[i]) != 1) return 0;
    lowest_bids(n, d, v, result);
    for (int i = 0; i < n; i++) printf("%d ", result[i]);
    printf("\n");
    free(d); free(v); free(result);
    return 0;
}
