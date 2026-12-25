#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* racks[100];
static int rack_size[100];
static int rack_count = 0, used_calls = 0;

int ask(int i, int j) {
    if (++used_calls > 2500) {
        printf("Too many questions\n");
        exit(0);
    }
    if (i < 1 || i > rack_count || j < 1 || j > rack_size[i - 1]) {
        printf("No such tag\n");
        exit(0);
    }
    return racks[i - 1][j - 1];
}

/* Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i. */
int find_price(int m, int k, const int* size) {
    int start[100] = {0}, seen_at[100], seen[100];
    for (int i = 0; i < m; i++) seen_at[i] = -1;
    int step = 1 << 20;
    while (1) {
        int live = 0;
        for (int i = 0; i < m; i++) live += start[i] < size[i];
        int share = k / live > 1 ? k / live : 1;
        while (step > share) step /= 2;
        int best = 0, chosen = -1, last = 0;
        for (int i = 0; i < m; i++) {
            if (start[i] >= size[i]) continue;
            int j = (start[i] + step < size[i] ? start[i] + step : size[i]) - 1;
            if (seen_at[i] != j) {
                seen_at[i] = j;
                seen[i] = ask(i + 1, j + 1);
            }
            if (chosen < 0 || seen[i] < best) {
                best = seen[i];
                chosen = i;
                last = j;
            }
        }
        int gone = last - start[chosen] + 1;
        if (gone >= k) return best;
        k -= gone;
        start[chosen] = last + 1;
    }
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    rack_count = m;
    for (int i = 0; i < m; i++) {
        scanf("%d", &rack_size[i]);
        racks[i] = (int*)malloc(sizeof(int) * rack_size[i]);
        for (int j = 0; j < rack_size[i]; j++) scanf("%d", &racks[i][j]);
    }
    printf("%d\n", find_price(m, k, rack_size));
    return 0;
}
