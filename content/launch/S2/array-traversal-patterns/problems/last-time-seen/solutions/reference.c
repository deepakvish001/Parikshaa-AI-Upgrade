#include <stdio.h>

static int a[2000];

/* Walk from the back: the first match we meet there is the last one in the list. */
int last_position(const int *a, int n, int x) {
    for (int i = n - 1; i >= 0; i--) {
        if (a[i] == x) return i + 1;
    }
    return -1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        printf("%d\n", last_position(a, n, x));
    }
    return 0;
}
