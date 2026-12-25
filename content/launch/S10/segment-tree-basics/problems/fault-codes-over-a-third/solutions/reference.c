#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, x, b, y; } Summary;

static void take(Summary* s, int c, int k) {
    if (k == 0) return;
    if (s->x && c == s->a) s->x += k;
    else if (s->y && c == s->b) s->y += k;
    else if (!s->x) { s->a = c; s->x = k; }
    else if (!s->y) { s->b = c; s->y = k; }
    else {
        int d = s->x < s->y ? s->x : s->y;
        if (k < d) d = k;
        s->x -= d;
        s->y -= d;
        k -= d;
        if (k) {
            if (!s->x) { s->a = c; s->x = k; }
            else { s->b = c; s->y = k; }
        }
    }
}

static Summary join(Summary left, Summary right) {
    take(&left, right.a, right.x);
    take(&left, right.b, right.y);
    return left;
}

static int by_value(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return a < b ? -1 : a > b;
}

static long long* keys;
static int* fen;
static int total_keys;
static Summary tree[1 << 17];

static int place(long long key) {
    int lo = 0, hi = total_keys;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void change(long long key, int d) {
    for (int i = place(key) + 1; i <= total_keys; i += i & -i) fen[i] += d;
}

static int upto(int i) {
    int total = 0;
    for (; i > 0; i &= i - 1) total += fen[i];
    return total;
}

/* events[j] = {1, i, x} meter i shows x, {2, l, r} question. For question number m, how_many[m] codes are written,
   sorted, into found[2 * m] and found[2 * m + 1]. Returns the number of questions. */
int common_codes(int n, const int* code, int q, int (*events)[3], int* found, int* how_many) {
    long long wide = n + 1;
    int* now = (int*)malloc(n * sizeof(int));
    keys = (long long*)malloc((n + q) * sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) keys[m++] = code[i] * wide + i + 1;
    for (int s = 0; s < q; s++)
        if (events[s][0] == 1) keys[m++] = events[s][2] * wide + events[s][1];
    qsort(keys, m, sizeof(long long), by_value);
    total_keys = 0;
    for (int i = 0; i < m; i++)
        if (total_keys == 0 || keys[i] != keys[total_keys - 1]) keys[total_keys++] = keys[i];
    fen = (int*)calloc(total_keys + 1, sizeof(int));
    int size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < n; i++) {
        now[i] = code[i];
        tree[size + i].a = code[i];
        tree[size + i].x = 1;
        change(code[i] * wide + i + 1, 1);
    }
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    int asked = 0;
    for (int s = 0; s < q; s++) {
        int a = events[s][1], b = events[s][2];
        if (events[s][0] == 1) {
            change(now[a - 1] * wide + a, -1);
            change(b * wide + a, 1);
            now[a - 1] = b;
            int node = size + a - 1;
            tree[node].a = b;
            for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
            continue;
        }
        Summary best = {0, 0, 0, 0};
        for (int lo = a - 1 + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) best = join(best, tree[lo++]);
            if (hi & 1) best = join(best, tree[--hi]);
        }
        int cand[2] = {best.a, best.b}, left[2] = {best.x, best.y}, k = 0;
        for (int j = 0; j < 2; j++) {
            if (!left[j]) continue;
            int times = upto(place(cand[j] * wide + b + 1)) - upto(place(cand[j] * wide + a));
            if (3 * times > b - a + 1) found[2 * asked + k++] = cand[j];
        }
        if (k == 2 && found[2 * asked] > found[2 * asked + 1]) {
            int t = found[2 * asked];
            found[2 * asked] = found[2 * asked + 1];
            found[2 * asked + 1] = t;
        }
        how_many[asked++] = k;
    }
    free(now);
    free(keys);
    free(fen);
    return asked;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* code = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &code[i]);
    int (*events)[3] = malloc(q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    int* found = (int*)malloc(2 * q * sizeof(int));
    int* how_many = (int*)malloc(q * sizeof(int));
    int asked = common_codes(n, code, q, events, found, how_many);
    for (int m = 0; m < asked; m++) {
        if (how_many[m] == 0) printf("-1");
        for (int j = 0; j < how_many[m]; j++) printf(j ? " %d" : "%d", found[2 * m + j]);
        printf("\n");
    }
    free(code);
    free(events);
    free(found);
    free(how_many);
    return 0;
}
