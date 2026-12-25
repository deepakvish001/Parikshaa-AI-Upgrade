#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int step_up(int v) {
    int low = v & -v;
    int carried = v + low;
    return carried | (((carried ^ v) >> 2) / low);
}

/* Writes the next larger and next smaller numbers with as many ones as x inside 30 bits, -1 when there is none. */
void lamp_neighbours(int x, int* larger, int* smaller) {
    const int full = (1 << 30) - 1;
    *larger = step_up(x);
    if (*larger > full) *larger = -1;
    *smaller = -1;
    if (x != full) {
        int other = step_up(full ^ x);
        if (other <= full) *smaller = full ^ other;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int x, larger, smaller;
        if (scanf("%d", &x) != 1) break;
        lamp_neighbours(x, &larger, &smaller);
        printf("%d %d\n", larger, smaller);
    }
    return 0;
}
