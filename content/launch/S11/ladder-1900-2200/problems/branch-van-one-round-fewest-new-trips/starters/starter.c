#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* from[i] -> to[i] are the m transfers. Write the extra trips into first and second, return their number. */
int add_trips(int n, int m, const int* from, const int* to, int* first, int* second) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* from = (int*)malloc(sizeof(int) * (m + 1));
    int* to = (int*)malloc(sizeof(int) * (m + 1));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    /* solve and print */
    free(from);
    free(to);
    return 0;
}
