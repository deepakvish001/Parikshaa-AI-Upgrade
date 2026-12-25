#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, b, size;
    int born, speed, wall_left, wall_right, alive;
} Block;

typedef struct {
    long long when;
    int slot, born;
} Death;

typedef struct {
    long long key;
    int raid;
} Name;

static int by_name(const void* p, const void* q) {
    const Name *x = p, *y = q;
    if (x->key != y->key) return x->key < y->key ? -1 : 1;
    return x->raid - y->raid;
}

static void add(int* tree, int m, int at, int d) {
    for (; at <= m; at += at & -at) tree[at] += d;
}

static int below(const int* tree, int at) {
    int s = 0;
    for (; at > 0; at -= at & -at) s += tree[at];
    return s;
}

/* slot (1-based) of the k-th live block, or m + 1 when there are fewer */
static int kth(const int* tree, int m, int k) {
    int at = 0, step = 1;
    while (step * 2 <= m) step *= 2;
    for (; step > 0; step /= 2)
        if (at + step <= m && tree[at + step] < k) {
            at += step;
            k -= tree[at];
        }
    return at + 1;
}

/* Raid i happens at minute t[i] on cells l[i]..r[i]. Writes the q counts. */
void hiding_places(int w, int q, const int* t, const int* l, const int* r, long long* answer) {
    /* a block is kept in a slot; slot order is the order of the cells */
    const long long wall_key = -10000000000LL;
    int m = q + 1;
    Name* names = (Name*)malloc(m * sizeof(Name));
    names[0].key = wall_key;
    names[0].raid = -1;
    for (int i = 0; i < q; i++) {
        names[i + 1].key = (long long)l[i] - t[i];
        names[i + 1].raid = i;
    }
    qsort(names, m, sizeof(Name), by_name);
    int* slot_of = (int*)malloc(q * sizeof(int));
    for (int s = 1; s < m; s++) slot_of[names[s].raid] = s + 1;
    Block* block = (Block*)calloc(m + 1, sizeof(Block));
    int* tree = (int*)calloc(m + 1, sizeof(int));
    Death* heap = (Death*)malloc((q + 1) * sizeof(Death));
    int heap_size = 0, live = 0;
    long long base = 0, rate = 0;
    for (int i = 0; i < q; i++) {
        long long now = t[i], lo = l[i], hi = r[i];
        while (heap_size > 0 && heap[0].when <= now) {
            Death top = heap[0], last = heap[--heap_size];
            int hole = 0;
            while (2 * hole + 1 < heap_size) {
                int c = 2 * hole + 1;
                if (c + 1 < heap_size && heap[c + 1].when < heap[c].when) c++;
                if (heap[c].when >= last.when) break;
                heap[hole] = heap[c];
                hole = c;
            }
            if (heap_size > 0) heap[hole] = last;
            Block* gone = &block[top.slot];
            if (!gone->alive || gone->born != top.born) continue;
            base -= gone->size;
            rate -= gone->speed;
            gone->alive = 0;
            add(tree, m, top.slot, -1);
            live--;
        }
        /* slots whose key is below lo - 1 - now */
        int low = 0, high = m;
        while (low < high) {
            int mid = (low + high) / 2;
            if (names[mid].key < lo - 1 - now) low = mid + 1;
            else high = mid;
        }
        int rank = below(tree, low);
        if (rank > 0) {
            Block* prev = &block[kth(tree, m, rank)];
            long long right = prev->wall_right ? w : prev->b - now;
            if (right >= lo - 1) rank--;
        }
        int reuse = 0;
        while (rank < live) {
            int s = kth(tree, m, rank + 1);
            Block* old = &block[s];
            long long left = old->wall_left ? 1 : old->a + now;
            if (left > r[i] + 1LL) break;
            long long right = old->wall_right ? w : old->b - now;
            if (left < lo) {
                lo = left;
                reuse = s;
            }
            if (right > hi) hi = right;
            base -= old->size;
            rate -= old->speed;
            old->alive = 0;
            add(tree, m, s, -1);
            live--;
        }
        int s = lo == 1 ? 1 : (reuse ? reuse : slot_of[i]);
        Block* made = &block[s];
        made->wall_left = lo == 1;
        made->wall_right = hi == w;
        made->a = lo - now;
        made->b = hi + now;
        made->born = i;
        made->alive = 1;
        made->size = (made->wall_right ? w : made->b) - (made->wall_left ? 1 : made->a) + 1;
        made->speed = !made->wall_left + !made->wall_right;
        add(tree, m, s, 1);
        live++;
        base += made->size;
        rate += made->speed;
        long long when = -1;
        if (!made->wall_left && !made->wall_right) when = (made->b - made->a) / 2 + 1;
        else if (!made->wall_left) when = w - made->a + 1;
        else if (!made->wall_right) when = made->b;
        if (when >= 0) {
            int hole = heap_size++;
            while (hole > 0 && heap[(hole - 1) / 2].when > when) {
                heap[hole] = heap[(hole - 1) / 2];
                hole = (hole - 1) / 2;
            }
            heap[hole] = (Death){when, s, i};
        }
        answer[i] = w - (base - rate * now);
    }
    free(names);
    free(slot_of);
    free(block);
    free(tree);
    free(heap);
}

int main(void) {
    int w, q;
    if (scanf("%d %d", &w, &q) != 2) return 0;
    int* t = (int*)malloc(3 * q * sizeof(int));
    int *l = t + q, *r = t + 2 * q;
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &l[i], &r[i]);
    hiding_places(w, q, t, l, r, answer);
    for (int i = 0; i < q; i++) printf("%lld ", answer[i]);
    printf("\n");
    free(t);
    free(answer);
    return 0;
}
