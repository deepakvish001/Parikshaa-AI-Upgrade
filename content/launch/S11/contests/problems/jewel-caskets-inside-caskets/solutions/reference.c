#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int side[200][3], inside[200][3], used[200], seen[200], total, trays;

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int place(int i) {
    for (int j = 0; j < total; j++) {
        if (seen[j] || !(side[i][0] < side[j][0] && side[i][1] < side[j][1] && side[i][2] < side[j][2])) continue;
        seen[j] = 1;
        if (used[j] < trays) {
            inside[j][used[j]++] = i;
            return 1;
        }
        for (int k = 0; k < trays; k++) {
            if (place(inside[j][k])) {
                inside[j][k] = i;
                return 1;
            }
        }
    }
    return 0;
}

/* box[3*i .. 3*i+2] are the sides of casket i. Returns how many caskets stay on the shelf. */
int caskets_on_shelf(int n, int c, const int* box) {
    total = n;
    trays = c;
    for (int i = 0; i < n; i++) {
        for (int k = 0; k < 3; k++) side[i][k] = box[3 * i + k];
        qsort(side[i], 3, sizeof(int), by_value);
        used[i] = 0;
    }
    int shelf = n;
    for (int i = 0; i < n; i++) {
        memset(seen, 0, sizeof(seen));
        if (place(i)) shelf--;
    }
    return shelf;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* box = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &box[i]);
    printf("%d\n", caskets_on_shelf(n, c, box));
    free(box);
    return 0;
}
