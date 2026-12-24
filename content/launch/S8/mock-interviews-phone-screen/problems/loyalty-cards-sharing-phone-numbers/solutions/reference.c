#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[200001];

static int root(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}
/* first[i] and second[i] are the phone ids of card i. Returns the customers, writes the most cards. */
int count_customers(int n, const int* first, const int* second, int* most) {
    static int cards[200001];
    for (int x = 0; x <= 200000; x++) parent[x] = x;
    for (int i = 0; i < n; i++) {
        int a = root(first[i]), b = root(second[i]);
        if (a != b) parent[a] = b;
    }
    int customers = 0;
    *most = 0;
    for (int i = 0; i < n; i++) {
        int r = root(first[i]);
        if (cards[r] == 0) customers++;
        cards[r]++;
        if (cards[r] > *most) *most = cards[r];
    }
    return customers;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* first = (int*)malloc(n * sizeof(int));
    int* second = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &first[i], &second[i]);
    int most;
    int customers = count_customers(n, first, second, &most);
    printf("%d %d\n", customers, most);
    free(first);
    free(second);
    return 0;
}
