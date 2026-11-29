#include <stdio.h>

static int a[100000], r[100000];

/* Fill r with the tokens of a, from the back of the queue to the front. */
void reverse_queue(const int *a, int n, int *r) {
    int j = 0;
    for (int i = n - 1; i >= 0; i--) {
        r[j] = a[i];
        j++;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    reverse_queue(a, n, r);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", r[i]);
    }
    putchar('\n');
    return 0;
}
