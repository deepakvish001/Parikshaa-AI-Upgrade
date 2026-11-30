#include <stdio.h>

static int a[100000];

/* Remove every x from a in place: move the kept values to the front, in order,
   and return how many you kept. main prints that count and the first boxes of a. */
int remove_all(int *a, int n, int x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int m = remove_all(a, n, x);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
