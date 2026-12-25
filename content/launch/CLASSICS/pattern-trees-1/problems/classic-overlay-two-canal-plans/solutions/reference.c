#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Node 0 means "no node". Returns the root of the merged tree. */
int merge_trees(int* val, int* left, int* right, int a, int b) {
    if (a == 0) return b;
    if (b == 0) return a;
    static int first[40001], second[40001];
    int top = 0;
    first[top] = a;
    second[top++] = b;
    while (top > 0) {
        top--;
        int x = first[top], y = second[top];
        val[x] += val[y];
        if (left[x] == 0) {
            left[x] = left[y];
        } else if (left[y]) {
            first[top] = left[x];
            second[top++] = left[y];
        }
        if (right[x] == 0) {
            right[x] = right[y];
        } else if (right[y]) {
            first[top] = right[x];
            second[top++] = right[y];
        }
    }
    return a;
}

static int val[40001], lc[40001], rc[40001], order_[40001], outl[40001], outr[40001];

int main(void) {
    int roots[2], used = 0;
    for (int t = 0; t < 2; t++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        int base = used;
        roots[t] = k ? base + 1 : 0;
        for (int i = 0; i < k; i++) {
            int l, r;
            used++;
            if (scanf("%d %d %d", &val[used], &l, &r) != 3) return 0;
            lc[used] = l ? base + l : 0;
            rc[used] = r ? base + r : 0;
        }
    }
    int root = merge_trees(val, lc, rc, roots[0], roots[1]);
    int count = 0;
    if (root) order_[count++] = root;
    for (int i = 0; i < count; i++) {
        int node = order_[i];
        if (lc[node]) { order_[count++] = lc[node]; outl[i] = count; }
        if (rc[node]) { order_[count++] = rc[node]; outr[i] = count; }
    }
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d %d %d\n", val[order_[i]], outl[i], outr[i]);
    return 0;
}
