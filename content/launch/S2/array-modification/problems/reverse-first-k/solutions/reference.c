#include <stdio.h>

static int a[100000];

/* Reverse boxes 0 to k - 1 in place; boxes k to n - 1 do not move. */
void reverse_first_k(int *a, int k) {
    int left = 0;
    int right = k - 1;
    while (left < right) {
        int tmp = a[left];
        a[left] = a[right];
        a[right] = tmp;
        left++;
        right--;
    }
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
