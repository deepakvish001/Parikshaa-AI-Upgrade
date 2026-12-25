#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int tubes;    // the number of tubes is already read
    int each;    // the shuttles in one tube are already read
    int loose;    // the loose shuttles are already read
    if (scanf("%d %d %d", &tubes, &each, &loose) != 3) return 0;

    // this runs, but gives a Wrong Answer: find and fix the bug
    int total = tubes + each + loose;
    printf("Shuttles: %d\n", total);
    return 0;
}
