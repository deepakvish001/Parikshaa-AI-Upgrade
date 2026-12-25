#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* home[i] (i = 1..n) is where the sari on hook i belongs.
   Write the swaps into first and second and return their number. */
int plan_swaps(int n, const int* home, int* first, int* second) {
    /* TODO: your code here */
    return 0;
}

static int first_hook[200000], second_hook[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* home = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &home[i]);
    /* solve and print */
    free(home);
    return 0;
}
