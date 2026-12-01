#include <stdio.h>

static long long a[200000];
static int neg[200000];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* neg[head .. tail - 1] is the queue of loss indices still in the window, oldest first. */
    int head = 0, tail = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) neg[tail++] = i;
        if (i >= k - 1) {
            while (head < tail && neg[head] < i - k + 1) head++;
            long long first = head < tail ? a[neg[head]] : 0;
            if (i > k - 1) putchar(' ');
            printf("%lld", first);
        }
    }
    putchar('\n');
    return 0;
}
