#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Seen {
    double cot;
    int pin;
};

static int wider_first(const void* p, const void* q) {
    double a = ((const struct Seen*)p)->cot, b = ((const struct Seen*)q)->cot;
    return (a > b) - (a < b);
}

/* Pin i has the place (x[i], y[i]), i from 0. Writes three pin numbers from 1 into answer. */
void three_pins(int n, const int* x, const int* y, int k, int* answer) {
    int a = 0, b = -1, held = 0;
    for (int i = 1; i < n; i++) {
        if (y[i] < y[a] || (y[i] == y[a] && x[i] < x[a])) a = i;
    }
    for (int i = 0; i < n; i++) {
        if (i == a) continue;
        if (b < 0 || (x[b] - x[a]) * (y[i] - y[a]) - (y[b] - y[a]) * (x[i] - x[a]) < 0) b = i;
    }
    /* the cotangent of the angle a-i-b: a wider angle gives a smaller number */
    struct Seen* order = (struct Seen*)malloc(n * sizeof(struct Seen));
    for (int i = 0; i < n; i++) {
        if (i == a || i == b) continue;
        int ax = x[a] - x[i], ay = y[a] - y[i], bx = x[b] - x[i], by = y[b] - y[i];
        order[held].cot = (double)(ax * bx + ay * by) / (double)(ax * by - ay * bx);
        order[held++].pin = i;
    }
    qsort(order, held, sizeof(struct Seen), wider_first);
    answer[0] = a + 1;
    answer[1] = b + 1;
    answer[2] = order[k].pin + 1;
    free(order);
}

int main(void) {
    int n, k, answer[3];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    three_pins(n, x, y, k, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    free(x);
    free(y);
    return 0;
}
