#include <stdio.h>

int walk(int n, int depth) {
    /* This call starts: print it, 2 spaces for every level above it. */
    for (int i = 0; i < depth; i++) fputs("  ", stdout);
    printf("walk(%d)\n", n);
    /* Base case: walk(0) and walk(1) are leaves. They count only themselves. */
    if (n < 2) return 1;
    /* Leap of faith: each child prints its whole subtree and returns its number of calls. */
    int left = walk(n - 1, depth + 1);
    int right = walk(n - 2, depth + 1);
    return 1 + left + right;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        int calls = walk(n, 0);
        printf("calls: %d\n", calls);
    }
    return 0;
}
