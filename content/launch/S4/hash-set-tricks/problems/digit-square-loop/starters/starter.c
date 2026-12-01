#include <stdio.h>

int main(void) {
    int w, q;
    if (scanf("%d %d", &w, &q) != 2) return 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        /* TODO: run the machine from x until it shows a number for the second time;
           print the number of steps and the length of the loop */
        printf("0 0\n");
    }
    return 0;
}
