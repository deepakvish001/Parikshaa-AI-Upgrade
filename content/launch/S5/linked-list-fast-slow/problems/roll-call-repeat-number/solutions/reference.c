#include <stdio.h>
#include <stdlib.h>

/* a[1..n+1] holds roll numbers in 1..n. Read slip i as an arrow i -> a[i].
   No slip holds n + 1, so slip n + 1 is never pointed to: start there. */
int find_repeat(const int *a, int n) {
    int slow = n + 1, fast = n + 1;
    /* Phase 1: slow follows 1 arrow, fast follows 2, until they stand on the same slip. */
    do {
        slow = a[slow];
        fast = a[a[fast]];
    } while (slow != fast);
    /* Phase 2: slow goes back to slip n + 1; both follow 1 arrow. They meet where the loop begins. */
    slow = n + 1;
    while (slow != fast) {
        slow = a[slow];
        fast = a[fast];
    }
    return slow;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        int *a = malloc(sizeof(int) * (n + 2));
        a[0] = 0;
        for (int i = 1; i <= n + 1; i++) scanf("%d", &a[i]);
        printf("%d\n", find_repeat(a, n));
        free(a);
    }
    return 0;
}
