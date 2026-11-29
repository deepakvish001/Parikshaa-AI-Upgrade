#include <stdio.h>

static int a[40000];

/* Print one line per item: its number (starting at 1), a colon, a space, and its price. */
void print_numbered(const int *a, int n) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    print_numbered(a, n);
    return 0;
}
