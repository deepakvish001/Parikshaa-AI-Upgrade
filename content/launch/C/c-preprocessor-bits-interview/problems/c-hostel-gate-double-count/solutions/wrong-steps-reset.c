#include <stdio.h>

static int t = 0;
static int steps = 0;

void gate(int x) {
    int shown = x;
    t++;
    if (t > x) shown = ++t;
    int k = x % 50;
    int top = 20;
    if (k++ > 20) top = k++;
    steps = 0;
    for (int n = x; n > 0; n /= 2) steps++;
    printf("%d %d %d %d\n", shown, top, k, steps);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int x;
        if (scanf("%d", &x) != 1) break;
        gate(x);
    }
    return 0;
}
