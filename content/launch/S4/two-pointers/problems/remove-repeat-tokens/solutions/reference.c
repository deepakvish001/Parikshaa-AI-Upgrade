#include <stdio.h>

static long long a[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* slow is the index of the last number kept; a[0] is always kept. */
    int slow = 0;
    for (int fast = 1; fast < n; fast++) {
        if (a[fast] != a[slow]) {
            slow++;
            a[slow] = a[fast];
        }
    }
    int k = slow + 1;
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf(i ? " %lld" : "%lld", a[i]);
    printf("\n");
    return 0;
}
