#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *regs[3], sizes[3];
    for (int r = 0; r < 3; r++) {
        if (scanf("%d", &sizes[r]) != 1) return 0;
        regs[r] = malloc(sizeof(int) * (size_t)sizes[r]);
        for (int i = 0; i < sizes[r]; i++) scanf("%d", &regs[r][i]);
    }
    int k = 0;
    /* TODO: find the different ids that appear in at least 2 of the 3 registers, in increasing order,
       print k on the first line and the ids on the second line */
    printf("%d\n", k);
    for (int r = 0; r < 3; r++) free(regs[r]);
    return 0;
}
