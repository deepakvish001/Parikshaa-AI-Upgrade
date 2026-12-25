#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *top, *place, *base, *width;  // of a cave: the head of its chain, its place there; of a head: where its tree starts, its leaves

// Cuts the mine into heavy chains and returns the cells that all their trees need.
int cutIntoChains(int n, const int* p) {
    int* under = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) under[i] = 1;
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    top = (int*)calloc(n + 1, sizeof(int));
    place = (int*)calloc(n + 1, sizeof(int));
    base = (int*)calloc(n + 1, sizeof(int));
    width = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) width[i] = 1;
    for (int v = n; v > 1; v--) under[p[v]] += under[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int v = 1; v <= n; v++) {
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
            place[v] = place[p[v]] + 1;
        } else {
            top[v] = v;
        }
        len[top[v]]++;
    }
    int cells = 0;
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        while (width[v] < len[v]) width[v] *= 2;
        base[v] = cells;
        cells += 2 * width[v];
    }
    return cells;
}
static int *high;  // the maximum of a block
static int *down, *up;  // turns in the lower half after the upper half was passed, and in the upper half after the lower one
static int needle, turns;

// Turns on the way down through block x when the needle starts at h.
int countDown(int b, int x, int size, int h) {
    int found = 0;
    while (x < size) {
        if (high[b + 2 * x] > h) {
            found += down[b + x];
            x = 2 * x;
        } else {
            x = 2 * x + 1;
        }
    }
    return high[b + x] > h ? found + 1 : found;
}

// The same on the way up.
int countUp(int b, int x, int size, int h) {
    int found = 0;
    while (x < size) {
        if (high[b + 2 * x + 1] > h) {
            found += up[b + x];
            x = 2 * x + 1;
        } else {
            x = 2 * x;
        }
    }
    return high[b + x] > h ? found + 1 : found;
}

void refresh(int b, int x, int size) {
    int near = high[b + 2 * x], far = high[b + 2 * x + 1];
    high[b + x] = near > far ? near : far;
    down[b + x] = countDown(b, 2 * x + 1, size, near);
    up[b + x] = countUp(b, 2 * x, size, far);
}

// Passes the places i..j that lie in block x (places lo..hi).
void walk(int b, int x, int size, int lo, int hi, int i, int j, int upwards) {
    if (j < lo || hi < i || high[b + x] <= needle) return;
    if (i <= lo && hi <= j) {
        turns += upwards == 1 ? countUp(b, x, size, needle) : countDown(b, x, size, needle);
        needle = high[b + x];
        return;
    }
    int mid = (lo + hi) >> 1;
    if (upwards == 1) {
        walk(b, 2 * x + 1, size, mid + 1, hi, i, j, upwards);
        walk(b, 2 * x, size, lo, mid, i, j, upwards);
    } else {
        walk(b, 2 * x, size, lo, mid, i, j, upwards);
        walk(b, 2 * x + 1, size, mid + 1, hi, i, j, upwards);
    }
}

// p[i] is the cave from which cave i was dug, a[i] the gas level of cave i. ops[i] is {1, v, y} or {2, u, v, h}.
// Return the answers of the lines of kind 2, in order.
// Writes the answers and returns how many there are.
int gauge_turns(int n, const int* p, const int* a, int q, int (*ops)[5], int* answers) {
    int count = 0;
    int cells = cutIntoChains(n, p);
    high = (int*)calloc(cells, sizeof(int));
    for (int i = 0; i < cells; i++) high[i] = -1;
    down = (int*)calloc(cells, sizeof(int));
    up = (int*)calloc(cells, sizeof(int));
    for (int v = 1; v <= n; v++) high[base[top[v]] + width[top[v]] + place[v]] = a[v];
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        for (int x = width[v] - 1; x > 0; x--) refresh(base[v], x, width[v]);
    }
    int* from = (int*)calloc(64, sizeof(int));  // the pieces of the way down: chain, first place, last place
    int* first = (int*)calloc(64, sizeof(int));
    int* last = (int*)calloc(64, sizeof(int));
    for (int t = 0; t < q; t++) {
        int u = ops[t][1], v = ops[t][2];
        if (ops[t][0] == 1) {
            int b = base[top[u]], size = width[top[u]];
            int x = size + place[u];
            high[b + x] = v;
            for (x >>= 1; x > 0; x >>= 1) refresh(b, x, size);
            continue;
        }
        needle = ops[t][3];
        turns = 0;
        int pieces = 0;
        while (top[u] != top[v]) {
            int h = top[u], g = top[v];
            if (h > g) {
                walk(base[h], 1, width[h], 0, width[h] - 1, 0, place[u], 1);
                u = p[h];
            } else {
                from[pieces] = g;
                first[pieces] = 0;
                last[pieces++] = place[v];
                v = p[g];
            }
        }
        int h = top[u];
        if (place[u] >= place[v]) {
            walk(base[h], 1, width[h], 0, width[h] - 1, place[v], place[u], 1);
        } else {
            from[pieces] = h;
            first[pieces] = place[u];
            last[pieces++] = place[v];
        }
        for (int d = pieces - 1; d >= 0; d--) {
            int g = from[d];
            walk(base[g], 1, width[g], 0, width[g] - 1, first[d], last[d], 0);
        }
        answers[count++] = turns;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    const int need[] = {0, 3, 4};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    int* answers = (int*)malloc(q * sizeof(int));
    int count = gauge_turns(n, p, a, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    return 0;
}
