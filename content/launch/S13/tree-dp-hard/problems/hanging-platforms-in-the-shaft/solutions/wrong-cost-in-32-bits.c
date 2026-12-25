#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a heap with the smallest value on top */
typedef struct {
    long long* a;
    int len, room;
} Heap;

typedef struct {
    Heap left, right; /* left: bends where f falls, negated. right: bends where f rises */
    long long move_left, move_right, lowest;
} Cost;

/* put x in and take the smallest out */
static long long push_pop(Heap* h, long long x) {
    if (h->len == 0 || h->a[0] >= x) return x;
    long long top = h->a[0];
    int i = 0;
    while (2 * i + 1 < h->len) {
        int j = 2 * i + 1;
        if (j + 1 < h->len && h->a[j + 1] < h->a[j]) j++;
        if (h->a[j] >= x) break;
        h->a[i] = h->a[j];
        i = j;
    }
    h->a[i] = x;
    return top;
}

static void push(Heap* h, long long x) {
    if (h->len == h->room) {
        h->room = h->room ? 2 * h->room : 2;
        h->a = (long long*)realloc(h->a, h->room * sizeof(long long));
    }
    int i = h->len++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

/* add max(0, a - x) */
static void add_falling(Cost* f, long long a) {
    long long r = push_pop(&f->right, a - f->move_right) + f->move_right;
    push(&f->left, f->move_left - r);
    f->lowest += a - r;
}

/* add max(0, x - a) */
static void add_rising(Cost* f, long long a) {
    long long l = f->move_left - push_pop(&f->left, f->move_left - a);
    push(&f->right, l - f->move_right);
    f->lowest = (int)(f->lowest + l - a);
}

/* Index 0 is not used; up, low and high start at index 2. Return the least cost. */
long long least_shift(int n, const long long* depth, const int* up, const long long* low, const long long* high) {
    Cost* state = (Cost*)calloc(n + 1, sizeof(Cost));
    long long answer = 0;
    for (int v = n; v >= 1; v--) {
        Cost mine = state[v];
        add_falling(&mine, depth[v]);
        add_rising(&mine, depth[v]);
        answer = mine.lowest;
        if (v == 1) {
            free(mine.left.a);
            free(mine.right.a);
            break;
        }
        mine.move_left -= high[v];
        mine.move_right -= low[v];
        Cost other = state[up[v]];
        if (other.left.len < mine.left.len) {
            Cost t = other;
            other = mine;
            mine = t;
        }
        other.lowest += mine.lowest;
        for (int i = 0; i < mine.left.len; i++) add_falling(&other, mine.move_left - mine.left.a[i]);
        for (int i = 0; i < mine.right.len; i++) add_rising(&other, mine.move_right + mine.right.a[i]);
        free(mine.left.a);
        free(mine.right.a);
        state[up[v]] = other;
    }
    free(state);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* depth = (long long*)calloc(n + 1, sizeof(long long));
    long long* low = (long long*)calloc(n + 1, sizeof(long long));
    long long* high = (long long*)calloc(n + 1, sizeof(long long));
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &depth[i]);
    for (int i = 2; i <= n; i++) scanf("%d %lld %lld", &up[i], &low[i], &high[i]);
    printf("%lld\n", least_shift(n, depth, up, low, high));
    free(depth);
    free(low);
    free(high);
    free(up);
    return 0;
}
