#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int value, when;
} Entry;

static int by_value(const void* a, const void* b) {
    int x = ((const Entry*)a)->value, y = ((const Entry*)b)->value;
    return (x > y) - (x < y);
}

static int table[17][100005];

static int place(const Entry* e, int n, int value) {
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (e[mid].value < value) low = mid + 1;
        else high = mid;
    }
    return low;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* reg = (int*)calloc(n, sizeof(int));
    Entry* e = (Entry*)calloc(n, sizeof(Entry));
    for (int t = 0; t < n; t++) {
        if (scanf("%d", &reg[t]) != 1) return 0;
        e[t].value = reg[t];
        e[t].when = t;
    }
    qsort(e, n, sizeof(Entry), by_value);
    for (int i = 0; i < n; i++) table[0][i] = e[i].when;
    for (int level = 1; (1 << level) <= n; level++) {
        int step = 1 << (level - 1);
        for (int i = 0; i + 2 * step <= n; i++) {
            int x = table[level - 1][i], y = table[level - 1][i + step];
            table[level][i] = x < y ? x : y;
        }
    }
    while (q--) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 0;
        int low = place(e, n, a < b ? a : b);
        int high = place(e, n, a < b ? b : a);
        int level = 0;
        while ((2 << level) <= high - low + 1) level++;
        int x = table[level][low], y = table[level][high - (1 << level) + 1];
        printf("%d\n", reg[x < y ? x : y]);
    }
    free(reg);
    free(e);
    return 0;
}
