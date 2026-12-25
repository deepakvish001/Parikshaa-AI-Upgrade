#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *order, *up, *tin;

/* depth-first walk without recursion */
static void walk(int n, int m, const int* a, const int* b, int root) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* near = (int*)malloc((2 * m + 1) * sizeof(int));
    int* pos = (int*)malloc((n + 2) * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        start[a[i]]++;
        start[b[i]]++;
    }
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = m - 1; i >= 0; i--) {
        near[--start[a[i]]] = b[i];
        near[--start[b[i]]] = a[i];
    }
    memcpy(pos, start, (n + 2) * sizeof(int));
    order = (int*)malloc((n + 1) * sizeof(int));
    up = (int*)calloc(n + 1, sizeof(int));
    tin = (int*)calloc(n + 1, sizeof(int));
    int seen = 0, top = 0;
    order[seen++] = root;
    tin[root] = seen;
    stack[top++] = root;
    while (top > 0) {
        int v = stack[top - 1];
        if (pos[v] == start[v + 1]) {
            top--;
            continue;
        }
        int x = near[pos[v]++];
        if (tin[x]) continue;
        order[seen++] = x;
        tin[x] = seen;
        up[x] = v;
        stack[top++] = x;
    }
    free(start);
    free(near);
    free(pos);
    free(stack);
}

typedef struct {
    unsigned long long code;
    int people;
} Cut;

static int by_code(const void* p, const void* q) {
    const Cut *x = (const Cut*)p, *y = (const Cut*)q;
    if (x->code != y->code) return x->code < y->code ? -1 : 1;
    return (x->people > y->people) - (x->people < y->people);
}

static unsigned long long seed = 2026;

static unsigned long long random_code(void) {
    unsigned long long x = (seed += 0x9E3779B97F4A7C15ULL);
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

/* w[1..n] are the people, road i joins a[i] and b[i]. Return the smallest difference or -1. */
int fairest_split(int n, int m, const int* w, const int* a, const int* b) {
    walk(n, m, a, b, 1);
    unsigned long long* code = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    int* crowd = (int*)malloc((n + 1) * sizeof(int));
    Cut* cuts = (Cut*)malloc(m * sizeof(Cut));
    int count = 0;
    memcpy(crowd, w, (n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        if (up[a[i]] == b[i] || up[b[i]] == a[i]) continue;
        unsigned long long x = random_code();
        code[a[i]] ^= x;
        code[b[i]] ^= x;
        cuts[count++] = (Cut){x, 0};
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = up[v];
        code[p] ^= code[v];
        crowd[p] += crowd[v];
        cuts[count++] = (Cut){code[v], crowd[v]};
    }
    qsort(cuts, m, sizeof(Cut), by_code);
    int total = crowd[1], best = total, i = 0;
    for (int j = 0; j < m; j++) {
        int people = cuts[j].people;
        if (cuts[j].code == 0) {
            int gap = abs(total - 2 * people);
            if (gap < best) best = gap;
            continue;
        }
        if (cuts[i].code != cuts[j].code) i = j;
        while (i + 1 < j && 2 * (people - cuts[i + 1].people) >= total) i++;
        for (int q = i; q <= i + 1 && q < j; q++) {
            int gap = abs(total - 2 * (people - cuts[q].people));
            if (gap < best) best = gap;
        }
    }
    free(code);
    free(crowd);
    free(cuts);
    return best < total ? best : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(m, sizeof(int));
    int* b = (int*)calloc(m, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", fairest_split(n, m, w, a, b));
    return 0;
}
