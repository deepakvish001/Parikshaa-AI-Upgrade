#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void z_array(const char* s, int len, int* z) {
    z[0] = 0;
    for (int i = 1, left = 0, right = 0; i < len; i++) {
        z[i] = 0;
        if (i < right) z[i] = right - i < z[i - left] ? right - i : z[i - left];
        while (i + z[i] < len && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > right) {
            left = i;
            right = i + z[i];
        }
    }
}

/* Returns the count and writes the first position (or -1). */
int near_matches(const char* text, const char* word, int* first) {
    /* TODO: your code here */
    *first = -1;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
