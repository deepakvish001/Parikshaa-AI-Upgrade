#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOKENS 1000001
#define HEAP 60000
typedef struct { int end, use, token; } Entry;
static int end_of[TOKENS], use_of[TOKENS], bag_of[TOKENS], time_of[TOKENS]; /* use 0: not there */
static Entry order[HEAP];
static int heap_size, uses, stored, capacity;

static int less(Entry a, Entry b) { return a.end != b.end ? a.end < b.end : a.use < b.use; }

static void push(Entry e) {
    int i = heap_size++;
    while (i > 0 && less(e, order[(i - 1) / 2])) {
        order[i] = order[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    order[i] = e;
}

static void pop(void) {
    Entry e = order[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && less(order[c + 1], order[c])) c++;
        if (!less(order[c], e)) break;
        order[i] = order[c];
        i = c;
    }
    order[i] = e;
}

static int fresh(void) {
    while (heap_size > 0) {
        if (use_of[order[0].token] == order[0].use) return 1;
        pop();
    }
    return 0;
}

static void drop(int token) {
    use_of[token] = 0;
    stored--;
}

static void clean(int t) {
    while (fresh() && order[0].end <= t) {
        drop(order[0].token);
        pop();
    }
}

static void store(int t, int token, int bag, int d) {
    Entry e;
    if (use_of[token] == 0) stored++;
    use_of[token] = ++uses;
    end_of[token] = t + d;
    bag_of[token] = bag;
    time_of[token] = d;
    e.end = t + d;
    e.use = uses;
    e.token = token;
    push(e);
}
/* Returns the token thrown out, or 0 when nothing is thrown out. */
int room_put(int t, int token, int bag, int d) {
    int victim = 0;
    clean(t);
    if (use_of[token] == 0 && stored == capacity) {
        fresh();
        victim = order[0].token;
        drop(victim);
    }
    store(t, token, bag, d);
    return victim;
}

/* Returns the bag number, or 0 when the token is not there. */
int room_get(int t, int token) {
    clean(t);
    if (use_of[token] == 0) return 0;
    store(t, token, bag_of[token], time_of[token]);
    return bag_of[token];
}

/* Returns the bag number, or 0 when the token is not there. */
int room_take(int t, int token) {
    clean(t);
    if (use_of[token] == 0) return 0;
    drop(token);
    return bag_of[token];
}

int room_count(int t) {
    clean(t);
    return stored;
}

int main(void) {
    int q, t, token, bag, d;
    char op[8];
    if (scanf("%d %d", &capacity, &q) != 2) return 0;
    while (q--) {
        scanf("%7s %d", op, &t);
        if (op[0] == 'C') {
            printf("%d\n", room_count(t));
            continue;
        }
        scanf("%d", &token);
        if (op[0] == 'P') {
            scanf("%d %d", &bag, &d);
            int out = room_put(t, token, bag, d);
            if (out) printf("OUT %d\n", out);
            else printf("OK\n");
        } else {
            int found = op[0] == 'G' ? room_get(t, token) : room_take(t, token);
            if (found) printf("%d\n", found);
            else printf("NONE\n");
        }
    }
    return 0;
}
