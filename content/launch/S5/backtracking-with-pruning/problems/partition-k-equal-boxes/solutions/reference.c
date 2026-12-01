#include <stdio.h>
#include <string.h>

static int n, k, target;
static int w[24], order_[24], line_w[24], used[24], truck[24];

int load_truck(int t, int start, int load, const int *free_after);

/* Starts truck t (0-based) with the first free parcel; 1 when every parcel gets a truck. */
int open_truck(int t) {
    int p, first, free_after[25];
    /* Base case: k - 1 trucks are full, so the free parcels weigh exactly target. They are the last truck. */
    if (t == k - 1) {
        for (p = 0; p < n; p++)
            if (!used[p]) truck[p] = t + 1;
        return 1;
    }
    /* free_after[p] = weight of the free parcels at line positions p .. n - 1 (for the bound). */
    free_after[n] = 0;
    for (p = n - 1; p >= 0; p--) free_after[p] = free_after[p + 1] + (used[p] ? 0 : line_w[p]);
    /* Symmetry: a new truck always starts with the first free parcel. */
    first = 0;
    while (used[first]) first++;
    used[first] = 1;
    truck[first] = t + 1;
    if (load_truck(t, first + 1, line_w[first], free_after)) return 1;
    used[first] = 0;
    truck[first] = 0;
    return 0;
}

/* Adds parcels from line position start on to truck t, which already holds load. */
int load_truck(int t, int start, int load, const int *free_after) {
    int p, x, tried = -1;
    if (load == target) return open_truck(t + 1);
    for (p = start; p < n; p++) {
        /* Bound: all free parcels from here on cannot fill the truck. */
        if (load + free_after[p] < target) break;
        x = line_w[p];
        /* Capacity, and equal weights: a parcel as heavy as the one that just failed fails too. */
        if (used[p] || load + x > target || x == tried) continue;
        used[p] = 1;
        truck[p] = t + 1;
        if (load_truck(t, p + 1, load + x, free_after)) return 1;
        used[p] = 0;
        truck[p] = 0;
        tried = x;
        /* Fail fast: x filled the truck exactly and still failed. */
        if (load + x == target) break;
    }
    return 0;
}

/* Returns 1 and fills truck[] (line order) when a packing exists, else 0. */
int pack_trucks(void) {
    long long total = 0;
    int i, j, heaviest = 0;
    for (i = 0; i < n; i++) {
        total += w[i];
        if (w[i] > heaviest) heaviest = w[i];
    }
    if (total % k != 0) return 0;
    target = (int)(total / k);
    if (heaviest > target) return 0;
    /* The line: heaviest first, equal weights in input order (insertion sort is stable). */
    for (i = 0; i < n; i++) {
        int cur = i;
        j = i - 1;
        while (j >= 0 && w[order_[j]] < w[cur]) {
            order_[j + 1] = order_[j];
            j--;
        }
        order_[j + 1] = cur;
    }
    for (i = 0; i < n; i++) line_w[i] = w[order_[i]];
    memset(used, 0, sizeof(used));
    return open_truck(0);
}

int main(void) {
    int i, answer[24];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (i = 0; i < n; i++) scanf("%d", &w[i]);
    if (!pack_trucks()) {
        printf("NO\n");
        return 0;
    }
    for (i = 0; i < n; i++) answer[order_[i]] = truck[i];
    printf("YES\n");
    for (i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
