#include <stdio.h>

/* One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p. */
static const char *TYPES[8] = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
static const int PARTNER[8] = {3, 4, 5, 0, 1, 2, 7, 6};
static int berths[20000];

/* Return the type of berth b (1..72), for example "LB". */
const char *berth_type(int b) {
    /* TODO: your code here */
    return "LB";
}

/* Return the number of the berth that faces berth b, in the same block of 8. */
int facing_berth(int b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) scanf("%d", &berths[i]);
    for (int i = 0; i < q; i++) printf("%s %d\n", berth_type(berths[i]), facing_berth(berths[i]));
    return 0;
}
