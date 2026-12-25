#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* line is a string of '0' and '1'. Return the smallest cost. */
int min_swaps(const char* line) {
    int n = (int)strlen(line);
    int wrong = 0, best = n;
    for (int i = 0; i < 2 * n; i++) {
        if (line[i % n] - '0' != i % 2) wrong++;
        if (i >= n && line[i - n] - '0' != (i - n) % 2) wrong--;
        if (i >= n - 1) {
            if (wrong < best) best = wrong;
            if (n - wrong < best) best = n - wrong;
        }
    }
    return best;
}

int main(void) {
    static char line[100005];
    if (scanf("%100000s", line) != 1) return 0;
    printf("%d\n", min_swaps(line));
    return 0;
}
