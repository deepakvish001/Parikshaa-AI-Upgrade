#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* returns the length and writes the dish */
int longest_loyalty(int n, const int* a, int* dish_out) {
    int best = 0, dish = 0;
    for (int j = 0; j < 20; j++) {
        int run = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] >> j & 1) {
                run++;
                if (run > best) { best = run; dish = j + 1; }
            } else {
                run = 0;
            }
        }
    }
    *dish_out = dish;
    return best;
}

int main(void) {
    static int a[100005];
    int n, dish;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int best = longest_loyalty(n, a, &dish);
    printf("%d %d\n", best, dish);
    return 0;
}
