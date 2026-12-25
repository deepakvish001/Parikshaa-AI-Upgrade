#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* deep;
static int *line, *side, *clear, *once, *near_, *after;
static long long total = 0;

/* how many of the first size boreholes of the stack are shallower than depth */
static int below(const int* stack, int size, int depth) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (deep[stack[mid]] < depth) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* afterwards line[lo..hi-1] holds the places lo..hi-1 from the shallowest to the deepest */
static void solve(int lo, int hi) {
    if (hi - lo < 2) return;
    int mid = (lo + hi) / 2;
    solve(lo, mid);
    solve(mid, hi);
    for (int p = lo, q = mid, k = lo; k < hi; k++) {
        if (q == hi || (p < mid && deep[line[p]] < deep[line[q]])) side[k] = line[p++];
        else side[k] = line[q++];
    }
    memcpy(line + lo, side + lo, (hi - lo) * sizeof(int));
    if (hi - lo < 3) return;
    /* clear, once: the west boreholes with 0 and with 1 west blocker so far */
    /* near_, after: the east ones that the next east borehole may see with 0 and with 1 borehole between */
    int f = 0, o = 0, e = 0, a = 0;
    for (int k = lo; k < hi; k++) {
        int i = line[k];
        if (i < mid) {
            while (o && once[o - 1] < i) o--;
            int cut = f;
            while (cut && clear[cut - 1] < i) cut--;
            for (int s = cut; s < f; s++) once[o++] = clear[s];
            clear[cut] = i;
            f = cut + 1;
        } else {
            while (a && after[a - 1] > i) a--;
            int cut = e;
            while (cut && near_[cut - 1] > i) cut--;
            int first = cut ? deep[near_[cut - 1]] : 0;
            int second = cut > 1 ? deep[near_[cut - 2]] : 0;
            if (a && deep[after[a - 1]] > second) second = deep[after[a - 1]];
            total += below(clear, f, first) - below(clear, f, second);
            total += o - below(once, o, first);
            for (int s = cut; s < e; s++) after[a++] = near_[s];
            near_[cut] = i;
            e = cut + 1;
        }
    }
}

/* d[i] is the depth of the i-th borehole from the west. Returns the number of pairs. */
long long count_pairs(int n, const int* d) {
    deep = d;
    line = malloc(n * sizeof(int));
    side = malloc(n * sizeof(int));
    clear = malloc(n * sizeof(int));
    once = malloc(n * sizeof(int));
    near_ = malloc(n * sizeof(int));
    after = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) line[i] = i;
    solve(0, n);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%lld\n", count_pairs(n, d));
    return 0;
}
