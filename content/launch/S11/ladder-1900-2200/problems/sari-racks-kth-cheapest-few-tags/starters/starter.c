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
    /* TODO: your code here */
    return 0;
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
    /* solve and print */
    return 0;
}
