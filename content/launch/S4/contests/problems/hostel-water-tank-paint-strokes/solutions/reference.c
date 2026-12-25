#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[i] is the number of coats panel i needs. Return the fewest strokes. */
long long min_strokes(int n, const int* h) {
    long long rises = 0, top = 0;
    for (int i = 0; i < n; i++) {
        int before = h[(i + n - 1) % n];
        if (h[i] > before) rises += h[i] - before;
        if (h[i] > top) top = h[i];
    }
    return rises > top ? rises : top;
}

static int coats[100005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &coats[i]);
    printf("%lld\n", min_strokes(n, coats));
    return 0;
}
