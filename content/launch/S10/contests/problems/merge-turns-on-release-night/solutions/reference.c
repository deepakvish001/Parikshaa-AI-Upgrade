#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] commits and cap b[i] for each branch. Returns the number of winning first moves. */
int winning_moves(int n, const int* a, const int* b) {
    int total = 0;
    for (int i = 0; i < n; i++) total ^= a[i] % (b[i] + 1);
    if (total == 0) return 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        int g = a[i] % (b[i] + 1);
        int t = g ^ total;
        if (t < g || (t <= b[i] && a[i] > b[i])) count++;
    }
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%d\n", winning_moves(n, a, b));
    return 0;
}
