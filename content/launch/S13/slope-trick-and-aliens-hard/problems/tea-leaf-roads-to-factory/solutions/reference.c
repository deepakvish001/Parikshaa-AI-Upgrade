#include <limits.h>
typedef struct {
    long long* a;
    int len, cap;
} Heap;

static void push(Heap* h, long long x) {
    if (h->len == h->cap) {
        h->cap = h->cap ? 2 * h->cap : 4;
        h->a = (long long*)realloc(h->a, h->cap * sizeof(long long));
    }
    int i = h->len++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

static long long pop(Heap* h) {
    long long top = h->a[0], x = h->a[--h->len];
    int i = 0;
    while (2 * i + 1 < h->len) {
        int c = 2 * i + 1;
        if (c + 1 < h->len && h->a[c + 1] < h->a[c]) c++;
        if (h->a[c] >= x) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = x;
    return top;
}

typedef struct {
    Heap small, large; /* the same gains, smallest first and largest first; true gain = stored gain - fall */
    long long fall, free_, locked, sure;
} Branch;

/* Removes `much` kg from the top of the heap; returns the sum of their stored gains. */
static long long take(Heap* h, int* kilos, long long much) {
    long long got = 0;
    while (much > 0) {
        long long code = h->a[0];
        int i = (int)(code & 32767);
        int part = much < kilos[i] ? (int)much : kilos[i];
        kilos[i] -= part;
        much -= part;
        got += part * (code >> 15);
        if (kilos[i] == 0) pop(h);
    }
    return got;
}

#define IMPOSSIBLE LLONG_MIN

/* Lists are 1-based. Returns the largest profit or IMPOSSIBLE. */
long long leaf_profit(int n, const int* stock, const int* price, const int* parent, const int* toll, const int* low,
                      const int* high) {
    int* kilos = (int*)malloc((n + 1) * sizeof(int));
    Branch* branch = (Branch*)calloc(n + 1, sizeof(Branch));
    for (int i = 1; i <= n; i++) {
        kilos[i] = stock[i];
        push(&branch[i].small, price[i] * 32768LL + i);
        push(&branch[i].large, -price[i] * 32768LL + i);
        branch[i].free_ = stock[i];
    }
    for (int v = n; v > 1; v--) {
        Branch *b = &branch[v], *p = &branch[parent[v]];
        if (b->locked > high[v] || b->locked + b->free_ < low[v]) return IMPOSSIBLE;
        long long extra = b->locked + b->free_ - high[v];
        if (extra > 0) {
            take(&b->small, kilos, extra);
            b->free_ -= extra;
        }
        long long more = low[v] - b->locked;
        if (more > 0) {
            b->sure += -take(&b->large, kilos, more) - more * b->fall;
            b->locked += more;
            b->free_ -= more;
        }
        b->fall += toll[v];
        b->sure -= toll[v] * b->locked;
        if (p->small.len < b->small.len) {
            Branch t = *p;
            *p = *b;
            *b = t;
        }
        p->locked += b->locked;
        p->sure += b->sure;
        p->free_ += b->free_;
        for (int j = 0; j < b->small.len; j++) {
            long long code = b->small.a[j], gain = (code >> 15) + p->fall - b->fall;
            int i = (int)(code & 32767);
            if (kilos[i] == 0) continue;
            push(&p->small, gain * 32768 + i);
            push(&p->large, -gain * 32768 + i);
        }
        free(b->small.a);
        free(b->large.a);
    }
    long long profit = branch[1].sure;
    for (int j = 0; j < branch[1].small.len; j++) {
        long long code = branch[1].small.a[j], gain = (code >> 15) - branch[1].fall;
        if (gain > 0) profit += gain * kilos[code & 32767];
    }
    free(branch[1].small.a);
    free(branch[1].large.a);
    free(branch);
    free(kilos);
    return profit;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v[6];
    for (int k = 0; k < 6; k++) v[k] = (int*)calloc(n + 1, sizeof(int));
    for (int k = 0; k < 2; k++)
        for (int i = 1; i <= n; i++) scanf("%d", &v[k][i]);
    for (int i = 2; i <= n; i++)
        for (int k = 2; k < 6; k++) scanf("%d", &v[k][i]);
    long long profit = leaf_profit(n, v[0], v[1], v[2], v[3], v[4], v[5]);
    if (profit == IMPOSSIBLE) printf("IMPOSSIBLE\n");
    else printf("%lld\n", profit);
    for (int k = 0; k < 6; k++) free(v[k]);
    return 0;
}
