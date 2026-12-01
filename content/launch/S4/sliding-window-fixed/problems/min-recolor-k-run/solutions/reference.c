#include <stdio.h>

static char s[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200004s", &n, &k, s) != 3) return 0;
    /* Count the white planks in the first window, planks 0 .. k - 1 (0-based). */
    int w = 0;
    for (int i = 0; i < k; i++)
        if (s[i] == 'W') w++;
    int best = w;
    /* Slide: plank i comes in, plank i - k goes out. */
    for (int i = k; i < n; i++) {
        w += (s[i] == 'W') - (s[i - k] == 'W');
        if (w < best) best = w;
    }
    printf("%d\n", best);
    return 0;
}
