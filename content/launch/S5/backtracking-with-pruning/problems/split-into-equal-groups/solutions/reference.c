#include <stdio.h>

static int n, k, target;
static int w[20], order_[20], sums[8], group_[20];

/* Puts the boxes order_[p..] into the k groups; 1 when every box has a group. */
int place(int p) {
    /* Base case: every box has a group, and no group passed the target, so every group is exactly the target. */
    if (p == n) return 1;
    int box = order_[p];
    int x = w[box];
    int empty_tried = 0;
    for (int j = 0; j < k; j++) {
        /* Rule check before we choose: the group must have room for this box. */
        if (sums[j] + x > target) continue;
        /* Symmetry: all empty groups look the same, so we try only the first empty one. */
        if (sums[j] == 0) {
            if (empty_tried) continue;
            empty_tried = 1;
        }
        sums[j] += x;
        group_[box] = j + 1;
        if (place(p + 1)) return 1;
        sums[j] -= x;
    }
    return 0;
}

/* Returns 1 and fills group_ when a split exists, else 0. */
int split_groups(void) {
    int total = 0, heaviest = 0;
    for (int i = 0; i < n; i++) {
        total += w[i];
        if (w[i] > heaviest) heaviest = w[i];
    }
    /* Prune 1: k equal groups need a total that k divides. */
    if (total % k != 0) return 0;
    target = total / k;
    /* Prune 2: a box heavier than one group can never fit. */
    if (heaviest > target) return 0;
    /* Heaviest first (equal weights keep their input order): an insertion sort is stable. */
    for (int i = 0; i < n; i++) {
        int b = i, q = i;
        while (q > 0 && w[order_[q - 1]] < w[b]) {
            order_[q] = order_[q - 1];
            q--;
        }
        order_[q] = b;
    }
    for (int j = 0; j < k; j++) sums[j] = 0;
    return place(0);
}

int main(void) {
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    if (!split_groups()) {
        printf("NO\n");
    } else {
        printf("YES\n");
        for (int i = 0; i < n; i++) printf("%d%c", group_[i], i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
