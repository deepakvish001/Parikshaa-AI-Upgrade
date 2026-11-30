#include <stdio.h>
#include <stdlib.h>

/* C has no priority queue, so this is a hand-written binary min-heap of (t, id) pairs.
   less() compares t first, then id, with < and never with a subtraction (t can be
   -2 * 10^9 and 2 * 10^9, and their difference does not fit in an int). cancel only clears
   waiting[id]; send pops stale entries off the top first (lazy deletion). */
#define MAXQ 40000
static int ht[MAXQ + 1], hid[MAXQ + 1], size;
static char waiting[1000001];

static int less(int i, int j) {
    if (ht[i] != ht[j]) return ht[i] < ht[j];
    return hid[i] < hid[j];
}

static void swap(int i, int j) {
    int a = ht[i], b = hid[i];
    ht[i] = ht[j]; hid[i] = hid[j];
    ht[j] = a; hid[j] = b;
}

static void push(int t, int id) {
    int i = ++size;
    ht[i] = t; hid[i] = id;
    while (i > 1 && less(i, i / 2)) { swap(i, i / 2); i /= 2; }
}

static void pop(void) {
    swap(1, size--);
    int i = 1;
    for (;;) {
        int l = 2 * i, r = l + 1, m = i;
        if (l <= size && less(l, m)) m = l;
        if (r <= size && less(r, m)) m = r;
        if (m == i) break;
        swap(i, m);
        i = m;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 9 + 1);
    size_t len = 0;
    char op[8];
    for (int k = 0; k < q; k++) {
        if (scanf("%7s", op) != 1) return 0;
        if (op[0] == 'a') {
            int id, t;
            if (scanf("%d %d", &id, &t) != 2) return 0;
            push(t, id);
            waiting[id] = 1;
        } else if (op[0] == 'c') {
            int id;
            if (scanf("%d", &id) != 1) return 0;
            waiting[id] = 0;
        } else {
            while (size > 0 && !waiting[hid[1]]) pop();
            if (size > 0) {
                int id = hid[1];
                pop();
                waiting[id] = 0;
                len += sprintf(out + len, "%d\n", id);
            } else {
                len += sprintf(out + len, "IDLE\n");
            }
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
