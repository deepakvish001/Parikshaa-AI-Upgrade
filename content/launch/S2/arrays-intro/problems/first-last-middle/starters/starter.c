#include <stdio.h>

static int a[100000];

/* Return the first mark of the list. */
int first_mark(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

/* Return the last mark of the list. */
int last_mark(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

/* Return the middle mark: the one in box (n - 1) / 2. */
int middle_mark(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d %d %d\n", first_mark(a, n), last_mark(a, n), middle_mark(a, n));
    }
    return 0;
}
