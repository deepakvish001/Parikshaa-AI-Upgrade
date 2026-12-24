#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest total at most t with no two neighbouring fields. */
int most_water(int n, int t, const int* w) {
    static char before[20001], last[20001], now[20001];
    before[0] = 1;
    last[0] = 1;
    for (int i = 0; i < n; i++) {
        int x = w[i];
        for (int s = 0; s <= t; s++) now[s] = last[s] || (s >= x && before[s - x]);
        for (int s = 0; s <= t; s++) {
            before[s] = last[s];
            last[s] = now[s];
        }
    }
    int best = t;
    while (!last[best]) best--;
    return best;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int w[200];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", most_water(n, t, w));
    return 0;
}
