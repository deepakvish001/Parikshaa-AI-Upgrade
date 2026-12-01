#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)(n + 1));   /* a[0..n], every value in 1..n */
    for (int i = 0; i <= n; i++) scanf("%d", &a[i]);
    /* slot i is an arrow i -> a[i]; the loop reached from slot 0 starts at the duplicate */
    int slow = a[0];
    int fast = a[a[0]];
    while (slow != fast) {   /* phase 1: 1 step and 2 steps until they meet */
        slow = a[slow];
        fast = a[a[fast]];
    }
    slow = 0;
    while (slow != fast) {   /* phase 2: 1 step each; they meet at the start of the loop */
        slow = a[slow];
        fast = a[fast];
    }
    printf("%d\n", slow);
    free(a);
    return 0;
}
