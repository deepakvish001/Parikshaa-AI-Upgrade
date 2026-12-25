#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill out[0..n-1] with the smallest permutation of 1..n that fits the marks. */
void smallest_order(int n, const char* marks, int* out) {
    int size = 0, start = 1;
    for (int i = 1; i <= n; i++) {
        if (i == n || marks[i - 1] == 'R') {
            for (int v = i; v >= start; v--) out[size++] = v;
            start = i + 1;
        }
    }
}

static char marks[100005];
static int out[100005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    if (n > 1) scanf("%100000s", marks);
    smallest_order(n, marks, out);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", out[i]);
    printf("\n");
    return 0;
}
