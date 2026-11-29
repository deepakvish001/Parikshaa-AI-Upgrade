#include <stdio.h>

static int a[100000];

/* Reverse the boxes a[left..right] in place with two pointers. */
void reverse_range(int *a, int left, int right) {
    while (left < right) {
        int t = a[left];
        a[left] = a[right];
        a[right] = t;
        left++;
        right--;
    }
}

/* Reverse every block of k boxes. The last block may be shorter; it is reversed too. */
void reverse_blocks(int *a, int n, int k) {
    for (int start = 0; start < n; start += k) {
        int end = (start + k < n ? start + k : n) - 1;
        reverse_range(a, start, end);
    }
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
