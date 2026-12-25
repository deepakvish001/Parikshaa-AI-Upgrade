#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void swap_tiles(int* row, int i, int j) {
    int x = row[i];
    row[i] = row[j];
    row[j] = x;
}

/* Returns a malloc'd row with exactly K wrong pairs, or NULL if impossible. */
int* pair_swaps(int n, long long K) {
    long long most = (long long)n * (n - 1) / 2;
    if (K > most || (n % 2 == 1 && n >= 3 && K == most - 1)) return NULL;
    int* row = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) row[i] = i + 1;
    int l = 0, r = n - 1;
    while (K > 0) {
        long long size = r - l + 1;
        if (size == 4 && (K == 2 || K == 4)) {
            if (K == 2) {
                swap_tiles(row, l, l + 1);
                swap_tiles(row, l + 2, l + 3);
            } else {
                swap_tiles(row, l, l + 2);
                swap_tiles(row, l + 1, l + 3);
            }
            break;
        }
        long long smaller = (size - 1) * (size - 2) / 2;
        int hole = (size - 1) % 2 == 1 && size >= 4 && K == smaller - 1;
        if (K <= smaller && !hole) {
            r--;
        } else {
            swap_tiles(row, l, r);
            K -= 2 * size - 3;
            l++;
            r--;
        }
    }
    return row;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long K;
        if (scanf("%d %lld", &n, &K) != 2) return 0;
        int* row = pair_swaps(n, K);
        if (row == NULL) {
            puts("-1");
            continue;
        }
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", row[i]);
        putchar('\n');
        free(row);
    }
    return 0;
}
