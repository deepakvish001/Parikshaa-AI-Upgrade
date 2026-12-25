#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *cuts, *up, *size_, *home, *first, *next, *item, *stack_a, *stack_b, *stack_old;
static const int *U, *V;
static long long *credit, now_ = 0;
static int used = 0, top = 0;

void place(int i, int lo, int hi, int a, int b, int link) {
    if (b <= lo || hi <= a) return;
    if (a <= lo && hi <= b) {
        item[used] = link;
        next[used] = first[i];
        first[i] = used++;
        return;
    }
    int mid = (lo + hi) / 2;
    place(2 * i, lo, mid, a, b, link);
    place(2 * i + 1, mid, hi, a, b, link);
}

int root(int x) {
    while (up[x] != x) x = up[x];
    return x;
}

void walk(int i, int lo, int hi) {
    int mark = top;
    for (int e = first[i]; e >= 0; e = next[e]) {
        int a = root(U[item[e]]), b = root(V[item[e]]);
        if (a == b) continue;
        if (size_[a] < size_[b]) {
            int s = a; a = b; b = s;
        }
        int old = home[a], child = home[b];
        int both = old | child;
        credit[a] += (old - both) * now_;
        credit[b] += (child - both) * now_ - credit[a];
        up[b] = a;
        size_[a] += size_[b];
        home[a] = both;
        stack_a[top] = a; stack_b[top] = b; stack_old[top] = old; top++;
    }
    if (hi - lo == 1) {
        now_ += cuts[hi] - cuts[lo];
    } else {
        int mid = (lo + hi) / 2;
        walk(2 * i, lo, mid);
        walk(2 * i + 1, mid, hi);
    }
    while (top > mark) {
        top--;
        int a = stack_a[top], b = stack_b[top], old = stack_old[top];
        int both = home[a];
        credit[b] += credit[a] + (both - home[b]) * now_;
        credit[a] += (both - old) * now_;
        up[b] = b;
        size_[a] -= size_[b];
        home[a] = old;
    }
}

int lower(const int* values, int count, int x) {
    int lo = 0, hi = count;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* link i joins u[i] and v[i] from minute l[i] to r[i]. Write the minutes of satellite x into answer[x - 1]. */
void minutes_online(int n, int t, int s, const int* gateways, int m, const int* u, const int* v, const int* l, const int* r,
                    long long* answer) {
    int count = 2 * m + 2;
    cuts = (int*)malloc(count * sizeof(int));
    cuts[0] = 1;
    cuts[1] = t + 1;
    for (int i = 0; i < m; i++) {
        cuts[2 + 2 * i] = l[i];
        cuts[3 + 2 * i] = r[i] + 1;
    }
    qsort(cuts, count, sizeof(int), by_value);
    int kept = 0;
    for (int i = 0; i < count; i++)
        if (kept == 0 || cuts[kept - 1] != cuts[i]) cuts[kept++] = cuts[i];
    int pieces = kept - 1;
    U = u;
    V = v;
    first = (int*)malloc(4 * pieces * sizeof(int));
    for (int i = 0; i < 4 * pieces; i++) first[i] = -1;
    next = (int*)malloc((m * 40 + 1) * sizeof(int));
    item = (int*)malloc((m * 40 + 1) * sizeof(int));
    for (int i = 0; i < m; i++) place(1, 0, pieces, lower(cuts, kept, l[i]), lower(cuts, kept, r[i] + 1), i);
    up = (int*)malloc((n + 1) * sizeof(int));
    size_ = (int*)malloc((n + 1) * sizeof(int));
    home = (int*)calloc(n + 1, sizeof(int));
    credit = (long long*)calloc(n + 1, sizeof(long long));
    stack_a = (int*)malloc((n + 1) * sizeof(int));
    stack_b = (int*)malloc((n + 1) * sizeof(int));
    stack_old = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        size_[i] = 1;
    }
    for (int i = 0; i < s; i++) home[gateways[i]] = 1;
    walk(1, 0, pieces);
    for (int x = 1; x <= n; x++) answer[x - 1] = credit[x] + home[x] * now_;
}

int main(void) {
    int n, m, s, t;
    if (scanf("%d %d %d %d", &n, &m, &s, &t) != 4) return 0;
    int* gateways = (int*)malloc(s * sizeof(int));
    for (int i = 0; i < s; i++) scanf("%d", &gateways[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* l = (int*)malloc((m + 1) * sizeof(int));
    int* r = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &l[i], &r[i]);
    long long* answer = (long long*)malloc(n * sizeof(long long));
    minutes_online(n, t, s, gateways, m, u, v, l, r, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
