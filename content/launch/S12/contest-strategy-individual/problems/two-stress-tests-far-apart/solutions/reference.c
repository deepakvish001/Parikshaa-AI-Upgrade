#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size;
static int tree[1 << 18], lazy[1 << 18];

static void add_from(int left, int d) {
    int v = size + left;
    tree[v] += d;
    while (v > 1) {
        if (!(v & 1)) {
            tree[v + 1] += d;
            lazy[v + 1] += d;
        }
        v /= 2;
        tree[v] = (tree[2 * v] > tree[2 * v + 1] ? tree[2 * v] : tree[2 * v + 1]) + lazy[v];
    }
}

int most_broken(int total, int gap, int n, const int* a, const int* b) {
    size = 1;
    while (size < total) size *= 2;
    int* start_head = (int*)calloc(total + 1, sizeof(int));
    int* end_head = (int*)calloc(total + 1, sizeof(int));
    int* start_next = (int*)calloc(n + 1, sizeof(int));
    int* end_next = (int*)calloc(n + 1, sizeof(int));
    int* diff = (int*)calloc(total + 1, sizeof(int));
    int* cover = (int*)calloc(total, sizeof(int));
    for (int i = 0; i < n; i++) {
        int left = a[i] + 1, right = total - b[i] - 1;
        if (left > right) continue;
        start_next[i + 1] = start_head[left];
        start_head[left] = i + 1;
        end_next[i + 1] = end_head[right + 1];
        end_head[right + 1] = i + 1;
        diff[left]++;
        diff[right + 1]--;
    }
    for (int x = 1; x < total; x++) {
        cover[x] = cover[x - 1] + diff[x];
        tree[size + x] = cover[x];
    }
    for (int v = size - 1; v > 0; v--) tree[v] = tree[2 * v] > tree[2 * v + 1] ? tree[2 * v] : tree[2 * v + 1];
    int best = 0;
    for (int x = 1; x < total; x++) {
        for (int i = start_head[x]; i > 0; i = start_next[i]) add_from(a[i - 1] + 1, -1);
        for (int i = end_head[x]; i > 0; i = end_next[i]) add_from(a[i - 1] + 1, 1);
        if (x > gap) {
            int v = size + x - gap, other = tree[v];
            while (v > 1) {
                if ((v & 1) && tree[v - 1] > other) other = tree[v - 1];
                v /= 2;
                other += lazy[v];
            }
            if (cover[x] + other > best) best = cover[x] + other;
        }
    }
    return best;
}

int main(void) {
    int n, total, gap;
    if (scanf("%d %d %d", &n, &total, &gap) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", most_broken(total, gap, n, a, b));
    return 0;
}
