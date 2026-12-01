#include <stdio.h>
#include <stdlib.h>

static int st[100000];

/* A climb is i < j with a[i] <= a[j]. Only a checkpoint lower than every checkpoint before it can be
   the best start, so the stack keeps those: values strictly falling from bottom to top. */
int widest_climb(const int *a, int n) {
    int top = 0, best = 0;
    for (int i = 0; i < n; i++)
        if (top == 0 || a[i] < a[st[top - 1]]) st[top++] = i;
    /* Walk the ends from the right. A start popped by end j is done: any later end is to the left of j. */
    for (int j = n - 1; j >= 0; j--) {
        while (top > 0 && a[st[top - 1]] <= a[j]) {
            if (j - st[top - 1] > best) best = j - st[top - 1];
            top--;
        }
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static int a[100000];
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", widest_climb(a, n));
    }
    return 0;
}
