#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int below(const int* places, int from, int to, int value) {
    while (from < to) {
        int mid = (from + to) / 2;
        if (places[mid] < value) from = mid + 1;
        else to = mid;
    }
    return from;
}
/* Writes into boss[i] the place (from 1) of the boss of the driver at place i + 1. */
void boss_seats(int n, const int* years, int* boss) {
    int* table[17];
    table[0] = (int*)malloc(n * sizeof(int));
    memcpy(table[0], years, n * sizeof(int));
    for (int level = 1; (1 << level) <= n; level++) {
        int count = n - (1 << level) + 1;
        table[level] = (int*)malloc(count * sizeof(int));
        for (int i = 0; i < count; i++) {
            int a = table[level - 1][i], b = table[level - 1][i + (1 << (level - 1))];
            table[level][i] = a > b ? a : b;
        }
    }
    int* start = (int*)calloc(100002, sizeof(int));
    int* places = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) start[years[i]]++;
    for (int v = 1; v <= 100001; v++) start[v] += start[v - 1];
    for (int i = n - 1; i >= 0; i--) places[--start[years[i]]] = i;
    int* groups = (int*)malloc(3 * (n + 2) * sizeof(int));
    int size = 1;
    groups[0] = 0;
    groups[1] = n - 1;
    groups[2] = 0;
    while (size > 0) {
        size--;
        int lo = groups[3 * size], hi = groups[3 * size + 1], above = groups[3 * size + 2];
        int level = 0;
        while ((2 << level) <= hi - lo + 1) level++;
        int a = table[level][lo], b = table[level][hi - (1 << level) + 1];
        int top = a > b ? a : b;
        int first = below(places, start[top], start[top + 1], lo);
        int end = below(places, start[top], start[top + 1], hi + 1);
        int head = places[(first + end - 1) / 2];
        boss[head] = above;
        if (head < hi) {
            groups[3 * size] = head + 1;
            groups[3 * size + 1] = hi;
            groups[3 * size + 2] = head + 1;
            size++;
        }
        if (lo < head) {
            groups[3 * size] = lo;
            groups[3 * size + 1] = head - 1;
            groups[3 * size + 2] = head + 1;
            size++;
        }
    }
    free(start);
    free(places);
    free(groups);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* years = (int*)malloc(n * sizeof(int));
    int* boss = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &years[i]);
    boss_seats(n, years, boss);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", boss[i]);
    printf("\n");
    free(years);
    free(boss);
    return 0;
}
