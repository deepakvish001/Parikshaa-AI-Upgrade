#include <stdio.h>

int countShots(const int *a, const int *aEnd, const int *b, const int *bEnd, int w) {
    int shots = 0;
    while (a < aEnd && b < bEnd) {
        if (*b < *a) {
            b++;
        } else if (*b - *a >= w && *b > *a) {
            a++;
        } else {
            shots++;
            a++;
            b++;
        }
    }
    return shots;
}

static int ready[20005];
static int starts[20005];

int main(void) {
    int n, m, w;
    if (scanf("%d %d", &w, &n) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &ready[i]) != 1) return 0;
    if (scanf("%d", &m) != 1) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d", &starts[i]) != 1) return 0;
    printf("%d\n", countShots(ready, ready + n, starts, starts + m, w));
    return 0;
}
