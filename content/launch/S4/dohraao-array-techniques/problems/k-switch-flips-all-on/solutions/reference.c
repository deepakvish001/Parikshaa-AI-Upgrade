#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    /* stop[j] = 1 when a press that started at j - k stops covering lamps at lamp j */
    char *stop = calloc((size_t)n + 1, 1);
    int cur = 0;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        cur ^= stop[i];
        int now = (s[i] - '0') ^ cur;
        if (now == 0) {
            if (i + k > n) {
                presses = -1;
                break;
            }
            presses++;
            cur ^= 1;
            stop[i + k] ^= 1;
        }
    }
    printf("%lld\n", presses);
    free(s);
    free(stop);
    return 0;
}
