#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int fits(const int* out, int limit) {
    return out['B'] <= limit && out['P'] <= limit && out['S'] <= limit && out['F'] <= limit;
}

/* roster has letters B, P, S, F. Return the length of the shortest block. */
int shortest_rewrite(const char* roster) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
