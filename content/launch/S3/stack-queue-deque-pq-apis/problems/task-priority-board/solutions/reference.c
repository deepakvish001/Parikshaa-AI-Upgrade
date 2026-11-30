#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no priority queue, so this is a binary heap of tasks in an array. first(a, b) says
   whether task a must be served before task b; h[0] is always the task to serve next. */
typedef struct {
    long long p, time;
    char name[12];
} Task;

static Task h[20005];
static int sz;

static int first(const Task *a, const Task *b) {
    if (a->p != b->p) return a->p > b->p;
    if (a->time != b->time) return a->time < b->time;
    return strcmp(a->name, b->name) < 0;
}

static void swap(int i, int j) {
    Task t = h[i];
    h[i] = h[j];
    h[j] = t;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[8];
    char *out = malloc((size_t)q * 10 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%7s", op) != 1) return 0;
        if (op[0] == 'a') {
            Task t;
            if (scanf("%11s %lld %lld", t.name, &t.p, &t.time) != 3) return 0;
            int i = sz++;
            h[i] = t;
            while (i > 0 && first(&h[i], &h[(i - 1) / 2])) {
                swap(i, (i - 1) / 2);
                i = (i - 1) / 2;
            }
        } else if (sz == 0) {
            len += sprintf(out + len, "IDLE\n");
        } else {
            len += sprintf(out + len, "%s\n", h[0].name);
            h[0] = h[--sz];
            int i = 0;
            for (;;) {
                int b = i, l = 2 * i + 1, r = 2 * i + 2;
                if (l < sz && first(&h[l], &h[b])) b = l;
                if (r < sz && first(&h[r], &h[b])) b = r;
                if (b == i) break;
                swap(i, b);
                i = b;
            }
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
