#include <stdio.h>

static int a[100000];

/* Reverse a in place: the last box comes first, the first box goes last.
   Change the array a itself: main prints it after the call. */
void reverse_shelf(int *a, int n) {
    /* TODO: your code here */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        reverse_shelf(a, n);
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
        printf("\n");
    }
    return 0;
}
