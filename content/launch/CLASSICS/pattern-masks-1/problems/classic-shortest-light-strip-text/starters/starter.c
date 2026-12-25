#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char names[12][24];
static char dp[1 << 12][12][256];

int shorter_text(const char* a, const char* b) {
    size_t x = strlen(a), y = strlen(b);
    if (x != y) return x < y;
    return strcmp(a, b) < 0;
}

/* words holds n names. Writes the shortest strip that shows them all into result. */
void shortest_text(int n, char words[][24], char* result) {
    /* TODO: your code here */
    result[0] = '\0';
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
