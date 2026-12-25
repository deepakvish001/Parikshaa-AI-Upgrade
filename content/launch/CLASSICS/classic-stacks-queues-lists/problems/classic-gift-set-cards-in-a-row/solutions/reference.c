#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* cards holds n numbers. Return 1 if they split into packs of k in a row, else 0. */
int can_pack(int n, int k, int* cards) {
    if (n % k) return 0;
    qsort(cards, n, sizeof(int), by_value);
    int* value = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(n * sizeof(int));
    int m = 0, ok = 1;
    for (int i = 0; i < n; i++) {
        if (m && value[m - 1] == cards[i]) {
            left[m - 1]++;
        } else {
            value[m] = cards[i];
            left[m++] = 1;
        }
    }
    for (int i = 0; i < m && ok; i++) {
        int copies = left[i];
        if (copies == 0) continue;
        for (int j = 0; j < k; j++) {
            if (i + j >= m || value[i + j] != value[i] + j || left[i + j] < copies) {
                ok = 0;
                break;
            }
            left[i + j] -= copies;
        }
    }
    free(value);
    free(left);
    return ok;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* cards = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cards[i]);
    puts(can_pack(n, k, cards) ? "YES" : "NO");
    free(cards);
    return 0;
}
