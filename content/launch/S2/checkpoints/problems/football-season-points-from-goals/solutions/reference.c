#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int season_points(const int* our, const int* their, int n) {
    int points = 0;
    for (int i = 0; i < n; i++) {
        if (our[i] > their[i]) points += 3;
        else if (our[i] == their[i]) points += 1;
    }
    return points;
}

int main(void) {
    int n;
    static int our[1005], their[1005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &our[i]);
    for (int i = 0; i < n; i++) scanf("%d", &their[i]);
    printf("%d\n", season_points(our, their, n));
    return 0;
}
