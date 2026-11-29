#include <stdio.h>

int main(void) {
    int r, bl;
    if (scanf("%d %d", &r, &bl) != 2) return 0;
    int overs = bl / 6;                  /* full overs */
    int extra = bl % 6;                  /* balls of the over that is not finished, 0 to 5 */
    double rate = (double) r * 6 / bl;   /* cast first, so the division keeps the decimals */
    printf("%d.%d\n", overs, extra);
    printf("%.2f\n", rate);
    return 0;
}
