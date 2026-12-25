#include <stdio.h>

void changeBin(int *bin, int kg) {
    *bin = *bin + kg;
    if (*bin < 0) *bin = 0;
}

int main(void) {
    int wheat, rice, q;
    if (scanf("%d %d %d", &wheat, &rice, &q) != 3) return 0;
    while (q--) {
        int which, kg;
        if (scanf("%d %d", &which, &kg) != 2) return 0;
        if (which == 1) changeBin(&wheat, kg);
        else changeBin(&rice, kg);
        printf("%d %d\n", wheat, rice);
    }
    return 0;
}
