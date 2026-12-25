#include <stdio.h>

int *moveActor(int *at, int *first, int n, int d) {
    int i = (int)(at - first);
    if (d < -i) return first;
    if (d >= n - i) return first + n - 1;
    return at + d;
}

int markNumber(const int *at, const int *first) {
    return (int)(at - first) + 1;
}

static int floorCells[4100];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *first = floorCells + 8;
    for (int i = 0; i < n; i++)
        if (scanf("%d", first + i) != 1) return 0;
    int *at = first;
    while (q--) {
        int d;
        if (scanf("%d", &d) != 1) return 0;
        at = moveActor(at, first, n, d);
        *at += 1;
        printf("%d %d\n", markNumber(at, first), *at);
    }
    return 0;
}
