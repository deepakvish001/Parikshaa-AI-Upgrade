#include <stdio.h>
#include <string.h>

static char cur[500][502], want[500][502];
static int n;

/* How many cells of the turned stencil differ from the picture. */
static int count_diff(void) {
    int diff = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (cur[i][j] != want[i][j]) diff++;
    return diff;
}

/* In place: transpose, then reverse each row. That is 1 clockwise quarter turn. */
static void rotate_clockwise(void) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            char t = cur[i][j];
            cur[i][j] = cur[j][i];
            cur[j][i] = t;
        }
    for (int i = 0; i < n; i++)
        for (int l = 0, r = n - 1; l < r; l++, r--) {
            char t = cur[i][l];
            cur[i][l] = cur[i][r];
            cur[i][r] = t;
        }
}

int main(void) {
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%501s", cur[i]);
    for (int i = 0; i < n; i++) scanf("%501s", want[i]);
    int ans = -1;
    /* Try 0, 90, 180, 270 in this order, so the first match is the smallest turn. */
    for (int step = 0; step < 4; step++) {
        if (count_diff() == 0) {
            ans = 90 * step;
            break;
        }
        rotate_clockwise();
    }
    printf("%d\n", ans);
    return 0;
}
