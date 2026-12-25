#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int width = 1;
static int low[1 << 18], many[1 << 18], add[1 << 18];

static void pull(int node) {
    int a = low[2 * node], b = low[2 * node + 1];
    low[node] = (a < b ? a : b) + add[node];
    many[node] = (a <= b ? many[2 * node] : 0) + (b <= a ? many[2 * node + 1] : 0);
}

static void bump(int node, int delta) {
    low[node] += delta;
    add[node] += delta;
}

static void change(int left, int right, int delta) {
    for (int l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) bump(l++, delta);
        if (r & 1) bump(--r, delta);
    }
    for (int node = (left + width) >> 1; node > 0; node >>= 1) pull(node);
    for (int node = (right + width) >> 1; node > 0; node >>= 1) pull(node);
}

static int ask(int left, int right) {
    int best = 1000000000, total = 0, size = 0;
    int parts[64];
    for (int l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) parts[size++] = l++;
        if (r & 1) parts[size++] = --r;
    }
    for (int i = 0; i < size; i++) {
        int node = parts[i];
        int value = low[node];
        for (int up = node >> 1; up > 0; up >>= 1) value += add[up];
        if (value < best) {
            best = value;
            total = many[node];
        } else if (value == best) {
            total += many[node];
        }
    }
    return total;
}

/* parent[i] is the parent of junction i (i = 2..n); event j is (t[j], v[j]).
   Write the answers of t = 2 into answers and return how many there are. */
int shared_hub(int n, const int* parent, int q, const int* t, const int* v, int* answers) {
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next_free = (int*)malloc((n + 1) * sizeof(int));
    char* opened = (char*)calloc(n + 1, 1);
    for (int i = 0; i <= n; i++) size[i] = next_free[i] = 1;
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        first[i] = next_free[parent[i]];
        next_free[parent[i]] += size[i];
        next_free[i] = first[i] + 1;
    }
    while (width < n) width *= 2;
    for (int i = 0; i < 2 * width; i++) {
        low[i] = n + 1;
        many[i] = 1;
        add[i] = 0;
    }
    for (int x = 0; x < n; x++) low[width + x] = 0;
    for (int node = width - 1; node > 0; node--) pull(node);
    int count = 0;
    for (int j = 0; j < q; j++) {
        int x = v[j];
        int left = first[x], right = first[x] + size[x] - 1;
        if (t[j] == 1) {
            opened[x] ^= 1;
            change(left, right, opened[x] ? 1 : -1);
        } else {
            answers[count++] = ask(left, right);
        }
    }
    free(size);
    free(first);
    free(next_free);
    free(opened);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int* t = (int*)malloc(q * sizeof(int));
    int* v = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &t[i], &v[i]);
    int count = shared_hub(n, parent, q, t, v, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    free(parent);
    free(t);
    free(v);
    free(answers);
    return 0;
}
