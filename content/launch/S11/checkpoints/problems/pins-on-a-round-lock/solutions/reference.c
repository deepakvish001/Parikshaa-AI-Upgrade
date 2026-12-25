#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pins[i] is 'U' or 'D', clockwise on a circle. Returns the fewest taps, or -1. */
int fewest_taps(int n, int k, const char* pins) {
    if (k == 2) {
        if (n % 2 == 1) return -1;
        int off = 0;
        for (int i = 0; i < n; i++) off += (pins[i] == 'U') != (i % 2 == 0);
        return off < n - off ? off : n - off;
    }
    int start = -1;
    for (int i = 0; i < n; i++) {
        if (pins[i] != pins[(i + n - 1) % n]) {
            start = i;
            break;
        }
    }
    if (start < 0) return (n + k - 1) / k;
    int taps = 0, length = 0;
    for (int step = 0; step < n; step++) {
        int i = (start + step) % n;
        length++;
        if (pins[(i + 1) % n] != pins[i]) {
            taps += length / k;
            length = 0;
        }
    }
    return taps;
}

int main(void) {
    static char pins[200005];
    int n, k;
    if (scanf("%d %d %200001s", &n, &k, pins) != 3) return 0;
    printf("%d\n", fewest_taps(n, k, pins));
    return 0;
}
