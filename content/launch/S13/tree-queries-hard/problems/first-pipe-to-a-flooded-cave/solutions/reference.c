#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *centre, *away;  // at level * (caves + 1) + cave: the centre of the piece in which the cave lies, and how far it is
static int *depth, *span;  // of a cave: its last level; of a centre: the farthest cave of its piece
static int *base, *width;  // of a centre: where its tree starts, its leaves
static int *wet, *crew, *best;  // of a block: the distance of its nearest flooded cave, the cost of its quickest crew, its best pair
static int *many, *heap;  // of a leaf: its flooded caves, the root of the heap of its crews
static int *cost, *line, *one, *two, *tall;  // of a node of a heap: its cost, the line in which the crew came, its children
static int *gone;  // of a line: 1 when its crew went home
static int *crown;  // the best pair over all centres
static int caves, none, roundUp, nodes;

// Joins two heaps with the smallest cost on top.
int join(int a, int b) {
    if (a == 0) return b;
    if (b == 0) return a;
    if (cost[a] > cost[b]) return join(b, a);
    two[a] = join(two[a], b);
    if (tall[one[a]] < tall[two[a]]) {
        int x = one[a];
        one[a] = two[a];
        two[a] = x;
    }
    tall[a] = tall[two[a]] + 1;
    return a;
}

int smaller(int a, int b) {
    return a < b ? a : b;
}

// Something changed at the distance y from the centre c.
void refresh(int c, int y) {
    int b = base[c], x = width[c] + y;
    int cell = b + x;
    while (heap[cell] != 0 && gone[line[heap[cell]]] == 1) heap[cell] = join(one[heap[cell]], two[heap[cell]]);
    wet[cell] = many[cell] > 0 ? y : none;
    crew[cell] = heap[cell] != 0 ? cost[heap[cell]] : none;
    best[cell] = wet[cell] + crew[cell];
    for (x >>= 1; x > 0; x >>= 1) {
        cell = b + x;
        int near = b + 2 * x, far = b + 2 * x + 1;
        int w = smaller(wet[near], wet[far]), g = smaller(crew[near], crew[far]);
        int k = smaller(wet[near] + crew[far], smaller(best[near], best[far]));
        if (wet[cell] == w && crew[cell] == g && best[cell] == k) return;
        wet[cell] = w;
        crew[cell] = g;
        best[cell] = k;
    }
    x = roundUp + c;
    crown[x] = best[b + 1];
    for (x >>= 1; x > 0; x >>= 1) crown[x] = smaller(crown[2 * x], crown[2 * x + 1]);
}

// Splits the mine at centres, all pieces of one level at once.
void split(int n, int* up) {
    int* cut = (int*)calloc(n + 1, sizeof(int));
    int* live = (int*)calloc(n + 1, sizeof(int));
    int* under = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* mid = (int*)calloc(n + 1, sizeof(int));
    int left = n;
    for (int i = 0; i < n; i++) live[i] = i + 1;
    cut[0] = 1;
    for (int level = 0; left > 0; level++) {
        int at = level * (n + 1);
        for (int i = 0; i < left; i++) under[live[i]] = 1;
        for (int i = left - 1; i >= 0; i--) {
            int v = live[i];
            if (cut[up[v]] == 0) under[up[v]] += under[v];
        }
        for (int i = 0; i < left; i++) {
            int v = live[i];
            head[v] = cut[up[v]] == 1 ? v : head[up[v]];
            if (2 * under[v] >= under[head[v]]) mid[head[v]] = v;  // the last one is the centre
            away[at + v] = -1;
        }
        for (int i = 0; i < left; i++) {
            int v = live[i];
            if (head[v] != v) continue;
            int d = 0;
            for (int x = mid[v]; x != v; x = up[x]) away[at + x] = d++;
            away[at + v] = d;
        }
        int rest = 0;
        for (int i = 0; i < left; i++) {
            int v = live[i];
            int c = mid[head[v]];
            centre[at + v] = c;
            if (away[at + v] < 0) away[at + v] = away[at + up[v]] + 1;
            if (away[at + v] > span[c]) span[c] = away[at + v];
            depth[v] = level;
        }
        for (int i = 0; i < left; i++) {
            int v = live[i];
            if (centre[at + v] == v) {
                cut[v] = 1;
            } else {
                live[rest++] = v;
            }
        }
        left = rest;
    }
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, v, a, r}, {2, v}, {3, v} or {4, v}.
// Writes the answers in order and returns how many there are.
int first_pumping(int n, const int* p, int q, int (*ops)[5], int* answers) {
    int count = 0;
    caves = n;
    none = 1050000000;
    centre = (int*)calloc(17 * (n + 1), sizeof(int));
    away = (int*)calloc(17 * (n + 1), sizeof(int));
    depth = (int*)calloc(n + 1, sizeof(int));
    span = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) up[v] = p[v];
    split(n, up);
    base = (int*)calloc(n + 1, sizeof(int));
    width = (int*)calloc(n + 1, sizeof(int));
    int cells = 0;
    for (int c = 1; c <= n; c++) {
        width[c] = 1;
        while (width[c] <= span[c]) width[c] *= 2;
        base[c] = cells;
        cells += 2 * width[c];
    }
    wet = (int*)calloc(cells, sizeof(int));
    crew = (int*)calloc(cells, sizeof(int));
    best = (int*)calloc(cells, sizeof(int));
    many = (int*)calloc(cells, sizeof(int));
    heap = (int*)calloc(cells, sizeof(int));
    for (int i = 0; i < cells; i++) wet[i] = none;
    for (int i = 0; i < cells; i++) crew[i] = none;
    for (int i = 0; i < cells; i++) best[i] = 2 * none;
    roundUp = 1;
    while (roundUp <= n) roundUp *= 2;
    crown = (int*)calloc(2 * roundUp, sizeof(int));
    for (int i = 0; i < 2 * roundUp; i++) crown[i] = 2 * none;
    cost = (int*)calloc(17 * q + 1, sizeof(int));
    line = (int*)calloc(17 * q + 1, sizeof(int));
    one = (int*)calloc(17 * q + 1, sizeof(int));
    two = (int*)calloc(17 * q + 1, sizeof(int));
    tall = (int*)calloc(17 * q + 1, sizeof(int));
    gone = (int*)calloc(q, sizeof(int));
    nodes = 0;
    int* here = (int*)calloc(n + 1, sizeof(int));  // the line in which the crew of a cave came
    for (int t = 0; t < q; t++) {
        int kind = ops[t][0], v = ops[t][1];
        if (kind == 1) here[v] = t;
        if (kind == 2) gone[here[v]] = 1;
        int a = ops[here[v]][2], r = ops[here[v]][3];
        for (int level = 0; level <= depth[v]; level++) {
            int c = centre[level * (n + 1) + v], d = away[level * (n + 1) + v];
            if (kind > 2) {
                many[base[c] + width[c] + d] += kind == 3 ? 1 : -1;
                refresh(c, d);
                continue;
            }
            if (d > r) continue;
            int y = smaller(r - d, span[c]);  // the pipe that is left at the centre
            if (kind == 1) {
                int cell = base[c] + width[c] + y;
                nodes++;
                cost[nodes] = a + d;
                line[nodes] = t;
                tall[nodes] = 1;
                heap[cell] = join(heap[cell], nodes);
            }
            refresh(c, y);
        }
        answers[count++] = crown[1] < none ? crown[1] : -1;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    const int need[] = {0, 4, 2, 2, 2};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    int* answers = (int*)calloc(q, sizeof(int));
    int count = first_pumping(n, p, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    return 0;
}
