#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key;
    int number;
} Entry;

static int before(Entry a, Entry b) {
    return a.key > b.key || (a.key == b.key && a.number < b.number);
}

static void push_entry(Entry* heap, int* len, Entry e) {
    int i = (*len)++;
    while (i > 0 && before(e, heap[(i - 1) / 2])) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = e;
}

static int pop_entry(Entry* heap, int* len) {
    int number = heap[0].number;
    Entry last = heap[--(*len)];
    int i = 0;
    while (2 * i + 1 < *len) {
        int c = 2 * i + 1;
        if (c + 1 < *len && before(heap[c + 1], heap[c])) c++;
        if (!before(heap[c], last)) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return number;
}

/* line i is t[i], u[i], g[i]; u[i] == 0 is a visit. Writes the answers into out, returns how many. */
int attend(int q, const int* t, const int* u, const int* g, int* out) {
    Entry* growing = (Entry*)malloc(q * sizeof(Entry));
    Entry* still = (Entry*)malloc(q * sizeof(Entry));
    int a = 0, b = 0, total = 0, m = 0;
    for (int i = 0; i < q; i++) {
        if (u[i]) {
            total++;
            Entry e = {g[i] ? (long long)u[i] - t[i] : u[i], total};
            if (g[i]) push_entry(growing, &a, e);
            else push_entry(still, &b, e);
            continue;
        }
        int use_growing = a > 0;
        if (use_growing && b > 0) {
            Entry first = {growing[0].key + t[i], growing[0].number};
            use_growing = before(first, still[0]);
        }
        if (use_growing) out[m++] = pop_entry(growing, &a);
        else if (b > 0) out[m++] = pop_entry(still, &b);
        else out[m++] = -1;
    }
    free(growing);
    free(still);
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* u = (int*)malloc(q * sizeof(int));
    int* g = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &u[i], &g[i]);
    int m = attend(q, t, u, g, out);
    for (int i = 0; i < m; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
