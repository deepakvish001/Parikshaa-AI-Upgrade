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
    /* TODO: your code here */
    *a = 0;
    *b = 0;
}

int main(void) {
    int n;
    if (scanf("%d %d %d", &n, &hidden_a, &hidden_b) != 3) return 0;
    int bits = 0;
    while ((n - 1) >> bits) bits++;
    limit_calls = 2 * bits - 1;
    /* solve and print */
    return 0;
}
