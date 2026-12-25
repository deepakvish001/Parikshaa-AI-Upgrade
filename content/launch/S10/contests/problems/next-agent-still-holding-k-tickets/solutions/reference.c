#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long top[1 << 17], add_[1 << 17], low[1 << 17];

static long long bigger(long long a, long long b) { return a > b ? a : b; }

static void apply(int node, long long a, long long b) {
    top[node] = bigger(top[node] + a, b);
    add_[node] += a;
    low[node] = bigger(low[node] + a, b);
}

static void push(int node) {
    if (add_[node] || low[node]) {
        apply(2 * node, add_[node], low[node]);
        apply(2 * node + 1, add_[node], low[node]);
        add_[node] = low[node] = 0;
    }
}

static void change(int node, int first, int last, int l, int r, long long a) {
    if (r < first || last < l) return;
    if (l <= first && last <= r) {
        apply(node, a, 0);
        return;
    }
    push(node);
    int mid = (first + last) / 2;
    change(2 * node, first, mid, l, r, a);
    change(2 * node + 1, mid + 1, last, l, r, a);
    top[node] = bigger(top[2 * node], top[2 * node + 1]);
}

static int search(int node, int first, int last, int p, long long k) {
    if (last < p || top[node] < k) return -1;
    if (first == last) return first;
    push(node);
    int mid = (first + last) / 2;
    int found = search(2 * node, first, mid, p, k);
    return found >= 0 ? found : search(2 * node + 1, mid + 1, last, p, k);
}

/* Event i has kind[i] and a[i]: for 1 and 2 they are l = a[i], r = b[i], v = c[i];
   for 3, p = a[i] and k = c[i]. Write the answers of type 3 into out and return how many there are. */
int next_loaded(int n, const int* tickets, int q, const int* kind, const int* a, const int* b, const long long* c, int* out) {
    int size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) top[size + i] = i < n ? tickets[i] : -1;
    for (int node = size - 1; node > 0; node--) top[node] = bigger(top[2 * node], top[2 * node + 1]);
    int count_out = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 3) {
            int found = search(1, 1, size, a[i], c[i]);
            out[count_out++] = found <= n ? found : -1;
        } else {
            change(1, 1, size, a[i], b[i], kind[i] == 1 ? c[i] : -c[i]);
        }
    }
    return count_out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* tickets = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &tickets[i]);
    int* kind = (int*)malloc(sizeof(int) * q);
    int* a = (int*)malloc(sizeof(int) * q);
    int* b = (int*)calloc(q, sizeof(int));
    long long* c = (long long*)malloc(sizeof(long long) * q);
    int* out = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &kind[i], &a[i]);
        if (kind[i] == 3)
            scanf("%lld", &c[i]);
        else
            scanf("%d %lld", &b[i], &c[i]);
    }
    int answers = next_loaded(n, tickets, q, kind, a, b, c, out);
    for (int i = 0; i < answers; i++) printf("%d\n", out[i]);
    free(tickets);
    free(kind);
    free(a);
    free(b);
    free(c);
    free(out);
    return 0;
}
