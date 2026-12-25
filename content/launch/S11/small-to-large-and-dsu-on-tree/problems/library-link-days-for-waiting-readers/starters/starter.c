#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
   Write the day of reader i into days[i]. */
void served_days(int n, int h, const int* hb, const int* ht, int r, const int* rb, const int* rt,
                 int m, const int* a, const int* b, int* days) {
    /* TODO: your code here */
    for (int i = 0; i < r; i++) days[i] = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
