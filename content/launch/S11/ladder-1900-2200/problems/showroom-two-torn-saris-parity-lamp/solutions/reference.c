#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int hidden_a, hidden_b, limit_calls, used = 0;

int ask(const int* items, int count) {
    if (++used > limit_calls) {
        printf("Too many questions\n");
        exit(0);
    }
    int c = 0;
    for (int i = 0; i < count; i++) c += (items[i] == hidden_a || items[i] == hidden_b);
    return c % 2;
}

/* Use ask(list, count) and write the two torn saris, smaller first. */
void find_torn(int n, int* a, int* b) {
    int bits = 0;
    while ((n - 1) >> bits) bits++;
    int* items = (int*)malloc(sizeof(int) * n);
    int x = 0;
    for (int j = 0; j < bits; j++) {
        int size = 0;
        for (int v = 1; v <= n; v++)
            if ((v - 1) >> j & 1) items[size++] = v;
        if (ask(items, size)) x |= 1 << j;
    }
    int high = 0;
    while (x >> (high + 1)) high++;
    int first = 0;
    for (int j = 0; j < bits; j++) {
        if (j == high) continue;
        int size = 0;
        for (int v = 1; v <= n; v++)
            if (!((v - 1) >> high & 1) && ((v - 1) >> j & 1)) items[size++] = v;
        if (ask(items, size)) first |= 1 << j;
    }
    *a = first + 1;
    *b = (first ^ x) + 1;
    free(items);
}

int main(void) {
    int n;
    if (scanf("%d %d %d", &n, &hidden_a, &hidden_b) != 3) return 0;
    int bits = 0;
    while ((n - 1) >> bits) bits++;
    limit_calls = 2 * bits - 1;
    int a, b;
    find_torn(n, &a, &b);
    printf("%d %d\n", a, b);
    return 0;
}
