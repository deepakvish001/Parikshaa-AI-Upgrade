#include <stdio.h>

static char enter[50000][6], leave[50000][6];
static int fees[50000];

/* enter[i] and leave[i] are "HH:MM" strings for car i.
   Fill fees with the fee of every car, in the same order. */
void parking_fees(char enter[][6], char leave[][6], int n, int *fees) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%5s", enter[i]);
    for (int i = 0; i < n; i++) scanf("%5s", leave[i]);
    parking_fees(enter, leave, n, fees);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", fees[i]);
    }
    putchar('\n');
    return 0;
}
