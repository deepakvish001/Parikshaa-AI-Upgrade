#include <stdio.h>

int main(void) {
    int length, width;
    if (scanf("%d %d", &length, &width) != 2) return 0;   // the plot's length and width are already read

    /* this runs, but gives a Wrong Answer: find and fix the bug */
    printf("DEBUG length=%d width=%d\n", length, width);
    printf("Plot: %d by %d\n", length, width);

    return 0;
}
