#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One number for each group: 1 for A, 2 for B, 4 for +. Returns how many groups. */
static int codes(const char* text, int* out) {
    int value = 0, n = 0;
    for (const char* p = text; *p; p++) {
        if (*p == 'A') value |= 1;
        else if (*p == 'B') value |= 2;
        else if (*p == '+' || *p == '-') {
            out[n++] = value | (*p == '+' ? 4 : 0);
            value = 0;
        }
    }
    return n;
}

/* Returns the patients served and writes the position of the first bag left (or 0). */
int serve_line(const char* bags, const char* patients, int* first_left) {
    /* TODO: your code here */
    *first_left = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
