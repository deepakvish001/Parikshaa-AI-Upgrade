#include <stdio.h>

static int a[100000];

/* Reverse only the first k boxes of a, in place. The boxes from k on stay where they are.
   Change the array a itself: main prints it after the call. */
void reverse_first_k(int *a, int k) {
    /* TODO: your code here */
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    reverse_first_k(a, k);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
