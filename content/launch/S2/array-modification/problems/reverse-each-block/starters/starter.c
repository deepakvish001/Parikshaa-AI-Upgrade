#include <stdio.h>

static int a[100000];

/* Reverse the boxes a[left..right] in place: swap the two ends and walk inwards. */
void reverse_range(int *a, int left, int right) {
    /* TODO: your code here */
}

/* Reverse every block of k boxes of a, in place. The last block may be shorter
   and must be reversed too. Tip: call reverse_range once per block. */
void reverse_blocks(int *a, int n, int k) {
    /* TODO: your code here */
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    reverse_blocks(a, n, k);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
