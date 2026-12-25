#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the letters into out and return how many, or -1 when impossible. */
int melt_plan(int a, int b, int c, int x, int y, int z, char* out) {
    int have[3] = {a, b, c}, want[3] = {x, y, z}, gap[3], times[3];
    for (int i = 0; i < 3; i++) gap[i] = have[i] - want[i];
    if ((gap[0] - gap[1]) % 3 != 0 || (gap[0] - gap[2]) % 3 != 0) return -1;
    int m = 0;
    for (int i = 0; i < 3; i++)
        if (gap[i] > m) m = gap[i];
    if (m == 0) return 0;
    if ((a > 0) + (b > 0) + (c > 0) < 2) return -1;
    for (int i = 0; i < 3; i++) times[i] = (m - gap[i]) / 3;
    for (int step = 0; step < m; step++) {
        int best = 0;
        while (!(times[best] && have[(best + 1) % 3] && have[(best + 2) % 3])) best++;
        times[best]--;
        for (int i = 0; i < 3; i++) have[i]--;
        have[best] += 3;
        out[step] = "KPC"[best];
    }
    return m;
}

int main(void) {
    static char out[400005];
    int a, b, c, x, y, z;
    if (scanf("%d %d %d %d %d %d", &a, &b, &c, &x, &y, &z) != 6) return 0;
    int m = melt_plan(a, b, c, x, y, z, out);
    printf("%d\n", m);
    if (m > 0) puts(out);
    return 0;
}
