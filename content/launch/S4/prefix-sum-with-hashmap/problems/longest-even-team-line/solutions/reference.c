#include <stdio.h>
#include <limits.h>

/* bal = boys minus girls, always between -n and n, so first[bal + n] is the map from a
   balance to the first index where it appeared (NONE if never). */
static char s[200005];
static int first[400001];

int main(void) {
    int n;
    if (scanf("%d %200004s", &n, s) != 2) return 0;
    const int NONE = INT_MIN;
    for (int j = 0; j <= 2 * n; j++) first[j] = NONE;
    first[n] = -1; /* the empty start has balance 0 at index -1 */
    int bal = 0, best = 0, start = 0;
    for (int i = 0; i < n; i++) {
        bal += (s[i] == 'B') ? 1 : -1;
        if (first[bal + n] != NONE) {
            int length = i - first[bal + n];
            if (length > best) { /* strictly longer: ties keep the earlier group */
                best = length;
                start = first[bal + n] + 2;
            }
        } else {
            first[bal + n] = i;
        }
    }
    printf("%d %d\n", best, start);
    return 0;
}
