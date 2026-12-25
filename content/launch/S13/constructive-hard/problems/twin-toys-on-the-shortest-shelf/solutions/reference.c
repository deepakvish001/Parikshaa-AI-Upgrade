#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* shelf_now;
static const int* name_now;

static void put(int a, int b) {
    shelf_now[a - 1] = shelf_now[b - 1] = name_now[b - a];
}

/* pairs around one centre: (left, right), (left + 1, right - 1), ... */
static void nest(int left, int right, int size) {
    for (int i = 0; i < size; i++) put(left + i, right - i);
}

static const int SMALL[6][5][2] = {
    {{0, 0}}, {{1, 2}}, {{1, 3}, {4, 5}}, {{1, 4}, {3, 5}, {6, 7}}, {{1, 5}, {2, 4}, {3, 6}, {7, 8}},
    {{1, 6}, {2, 4}, {3, 7}, {5, 8}, {9, 10}}};

/* g[i] is the distance of pair i, for i = 1..n. Fill shelf (2n + 1 places, all 0) and return its length. */
int twin_shelf(int n, const int* g, int* shelf) {
    int* pair_of = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) pair_of[g[i]] = i;
    shelf_now = shelf;
    name_now = pair_of;
    int s = (n + 1) / 4;
    if (n <= 5) {
        for (int i = 0; i < n; i++) put(SMALL[n][i][0], SMALL[n][i][1]);
    } else if (n % 4 == 0) {
        nest(4 * s, 8 * s, 2 * s);
        nest(1, 4 * s - 2, s - 2);
        nest(s + 2, 3 * s - 1, s - 2);
        put(s - 1, 3 * s);
        put(s, s + 1);
        put(2 * s, 4 * s - 1);
        put(2 * s + 1, 6 * s);
    } else if (n % 4 == 1) {
        nest(4 * s + 2, 8 * s + 2, 2 * s);
        nest(1, 4 * s, s);
        nest(s + 3, 3 * s, s - 2);
        put(s + 1, s + 2);
        put(2 * s + 1, 6 * s + 2);
        put(2 * s + 2, 4 * s + 1);
    } else if (n % 4 == 2) {
        nest(1, 4 * s + 1, 2 * s);
        nest(4 * s + 4, 8 * s + 3, s - 1);
        nest(5 * s + 3, 7 * s + 2, s - 1);
        put(2 * s + 1, 6 * s + 2);
        put(4 * s + 2, 6 * s + 3);
        put(4 * s + 3, 8 * s + 5);
        put(7 * s + 3, 7 * s + 4);
    } else {
        nest(4 * s + 1, 8 * s - 3, 2 * s - 2);
        nest(1, 4 * s - 2, s - 2);
        nest(s + 2, 3 * s - 1, s - 2);
        put(s - 1, 3 * s);
        put(s, s + 1);
        put(2 * s, 4 * s - 1);
        put(2 * s + 1, 6 * s - 1);
        put(4 * s, 8 * s - 1);
    }
    free(pair_of);
    return n % 4 < 2 ? 2 * n : 2 * n + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* g = (int*)calloc(n + 1, sizeof(int));
    int* shelf = (int*)calloc(2 * n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &g[i]);
    int length = twin_shelf(n, g, shelf);
    printf("%d\n", length);
    for (int i = 0; i < length; i++) printf("%d%c", shelf[i], i == length - 1 ? '\n' : ' ');
    free(g);
    free(shelf);
    return 0;
}
