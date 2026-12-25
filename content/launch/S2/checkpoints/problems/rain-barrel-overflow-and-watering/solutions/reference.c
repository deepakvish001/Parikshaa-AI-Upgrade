#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the litres spilled and writes the litres left into *left. */
int rain_barrel(int cap, int use, const int* r, int n, int* left) {
    int water = 0, spilled = 0;
    for (int i = 0; i < n; i++) {
        water += r[i];
        if (water > cap) {
            spilled += water - cap;
            water = cap;
        }
        water = water > use ? water - use : 0;
    }
    *left = water;
    return spilled;
}

int main(void) {
    int n, cap, use, left;
    static int r[1005];
    if (scanf("%d %d %d", &n, &cap, &use) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    int spilled = rain_barrel(cap, use, r, n, &left);
    printf("%d %d\n", spilled, left);
    return 0;
}
