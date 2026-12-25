#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price has n prices. Returns the number of trays and writes the position of the sold item. */
int best_sale(int n, const int* price, int* sold_at) {
    const int big = 2000000000;
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* second = (int*)calloc(n + 1, sizeof(int));
    int* where = (int*)calloc(n + 1, sizeof(int));
    low[n] = big;
    second[n] = big;
    for (int i = n - 1; i >= 0; i--) {
        int value = price[i];
        low[i] = low[i + 1];
        second[i] = second[i + 1];
        where[i] = where[i + 1];
        if (value < low[i]) {
            second[i] = low[i];
            low[i] = value;
            where[i] = i;
        } else if (value < second[i]) {
            second[i] = value;
        }
    }
    int* add = (int*)calloc(n + 1, sizeof(int));
    int top = 0, nextTop = 0, topAt = -1;
    for (int cut = 1; cut < n; cut++) {
        int value = price[cut - 1];
        if (value > top) {
            nextTop = top;
            top = value;
            topAt = cut - 1;
        } else if (value > nextTop) {
            nextTop = value;
        }
        int whole = top <= low[cut];
        // sold item on the left of the cut: positions 0 .. cut - 2
        if (whole) {
            add[0]++;
            add[cut - 1]--;
        } else if (nextTop <= low[cut] && topAt < cut - 1 && top > nextTop) {
            add[topAt]++;
            add[topAt + 1]--;
        }
        // sold item on the right of the cut: positions cut .. n - 1
        if (cut < n - 1) {
            if (whole) {
                add[cut]++;
                add[n]--;
            } else if (top <= second[cut] && second[cut] > low[cut]) {
                add[where[cut]]++;
                add[where[cut] + 1]--;
            }
        }
    }
    int best = -1, sold = 0, running = 0;
    for (int i = 0; i < n; i++) {
        running += add[i];
        if (running > best) {
            best = running;
            sold = i + 1;
        }
    }
    *sold_at = sold;
    free(low);
    free(second);
    free(where);
    free(add);
    return best + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    int sold;
    int trays = best_sale(n, price, &sold);
    printf("%d %d\n", trays, sold);
    free(price);
    return 0;
}
