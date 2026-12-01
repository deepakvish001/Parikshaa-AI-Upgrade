#include <stdio.h>

static int a[100000];

/* Reverse a in place: swap the two ends, then walk both indexes inwards. */
void reverse_shelf(int *a, int n) {
    int left = 0;
    int right = n - 1;
    while (left < right) {
        int tmp = a[left];
        a[left] = a[right];
        a[right] = tmp;
        left++;
        right--;
    }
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
