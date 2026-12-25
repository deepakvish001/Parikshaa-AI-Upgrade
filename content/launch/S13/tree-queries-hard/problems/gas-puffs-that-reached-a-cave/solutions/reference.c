#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int smallerFirst(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int *child, *sibling;  // the caves dug from a cave, as a linked list
static int *sourceAt, *askAt, *older;  // the lines of a cave: its sources, its questions, and the next line of the same list
static int *gone, *order, *above, *part;
static long long *far, *puffs, *keys, *count_, *minutes;
static int len;

// Puts u at the end of the list of caves if it can still be reached from v.
void reach(int u, int v, long long d) {
    if (u == 0 || u == above[v] || gone[u] == 1) return;
    above[u] = v;
    far[u] = d;
    order[len++] = u;
}

// Adds all caves behind those from place `at` on.
void spread(int at, const int* p, const int* w) {
    for (int i = at; i < len; i++) {
        int v = order[i];
        part[v] = 1;
        reach(p[v], v, far[v] + w[v]);
        for (int u = child[v]; u > 0; u = sibling[u]) reach(u, v, far[v] + w[u]);
    }
}

// Adds sign * (puffs from the sources in the caves at places from..len-1 to the questions there), all by way of the centre.
void settle(int from, int sign, int (*ops)[5]) {
    int m = 0, asked = 0;
    for (int i = from; i < len; i++) {
        int v = order[i];
        if (askAt[v] >= 0) asked = 1;
        for (int e = sourceAt[v]; e >= 0; e = older[e]) keys[m++] = 2 * (ops[e][1] + far[v]) + ops[e][0] - 1;
    }
    if (m == 0 || asked == 0) return;
    qsort(keys, m, sizeof(long long), smallerFirst);
    for (int i = 0; i < m; i++) {
        long long bit = keys[i] % 2;
        count_[i + 1] = count_[i] + 1 - 2 * bit;
        minutes[i + 1] = minutes[i] + (1 - 2 * bit) * ((keys[i] - bit) / 2);
    }
    for (int i = from; i < len; i++) {
        int v = order[i];
        for (int e = askAt[v]; e >= 0; e = older[e]) {
            long long left = ops[e][1] - far[v];
            int lo = 0, hi = m;  // how many keys are at most 2 * left + 1
            while (lo < hi) {
                int mid = (lo + hi) >> 1;
                if (keys[mid] <= 2 * left + 1) lo = mid + 1;
                else hi = mid;
            }
            puffs[e] += sign * (count_[lo] * left - minutes[lo]);
        }
    }
}

// p[i] is the cave above cave i, w[i] the minutes a puff needs between them. ops[i] is {1, t, v}, {2, t, v} or {3, t, v}.
// Return the answers of the lines of kind 3, in order.
// Writes the answers and returns how many there are.
int puffs_arrived(int n, const int* p, const int* w, int q, int (*ops)[5], long long* answers) {
    int count = 0;
    child = (int*)calloc(n + 1, sizeof(int));
    sibling = (int*)calloc(n + 1, sizeof(int));
    sourceAt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) sourceAt[i] = -1;
    askAt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) askAt[i] = -1;
    older = (int*)calloc(q, sizeof(int));
    gone = (int*)calloc(n + 1, sizeof(int));
    order = (int*)calloc(n + 1, sizeof(int));
    above = (int*)calloc(n + 1, sizeof(int));
    part = (int*)calloc(n + 1, sizeof(int));
    far = (long long*)calloc(n + 1, sizeof(long long));
    puffs = (long long*)calloc(q, sizeof(long long));
    keys = (long long*)calloc(q + 1, sizeof(long long));
    count_ = (long long*)calloc(q + 1, sizeof(long long));
    minutes = (long long*)calloc(q + 1, sizeof(long long));
    for (int v = 2; v <= n; v++) {
        sibling[v] = child[p[v]];
        child[p[v]] = v;
    }
    for (int e = 0; e < q; e++) {
        int v = ops[e][2];
        if (ops[e][0] == 3) {
            older[e] = askAt[v];
            askAt[v] = e;
        } else {
            older[e] = sourceAt[v];
            sourceAt[v] = e;
        }
        continue;
    }
    int* starts = (int*)calloc(n + 1, sizeof(int));
    int waiting = 0;
    starts[waiting++] = 1;
    while (waiting > 0) {
        int centre = starts[--waiting];
        order[0] = centre;
        above[centre] = 0;
        len = 1;
        spread(0, p, w);
        int all = len;
        for (int i = all - 1; i >= 0; i--) {
            int v = order[i];
            if (2 * part[v] >= all) {
                centre = v;  // the deepest cave with at least half of the caves below it
                break;
            }
            part[above[v]] += part[v];
        }
        gone[centre] = 1;
        order[0] = centre;
        above[centre] = 0;
        far[centre] = 0;
        len = 1;
        for (int k = child[centre], up = p[centre]; k > 0 || up > 0;) {
            int side = up > 0 ? up : k, at = len;
            long long d = up > 0 ? w[centre] : w[k];
            if (up > 0) up = 0;
            else k = sibling[k];
            reach(side, centre, d);
            if (len == at) continue;
            spread(at, p, w);
            starts[waiting++] = side;
            settle(at, -1, ops);
        }
        settle(0, 1, ops);
    }
    for (int e = 0; e < q; e++) {
        if (ops[e][0] != 3) continue;
        answers[count++] = puffs[e];
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int* w = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &w[i]);
    const int need[] = {0, 3, 3, 3};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = puffs_arrived(n, p, w, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
