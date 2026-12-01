#include <stdio.h>

#define MINUTES 1440 /* minutes 0..1439 in one day */

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* diff[x]: how the number of trains at the station changes at minute x. */
    static int diff[MINUTES + 1];
    for (int k = 0; k < n; k++) {
        int ah, am, dh, dm;
        scanf("%d:%d %d:%d", &ah, &am, &dh, &dm);
        diff[ah * 60 + am] += 1;
        diff[dh * 60 + dm] -= 1;
    }
    int cur = 0, best = 0;
    for (int m = 0; m < MINUTES; m++) {
        cur += diff[m];
        if (cur > best) best = cur;
    }
    printf("%d\n", best);
    return 0;
}
