#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the order into order[0..n-1] and returns 1, or returns 0 when there is no line x. */
int xth_order(int n, long long x, int* order) {
    static long long ways[21][21];
    static char used[100005];
    const int top = 20;
    ways[0][0] = 1;
    for (int m = 1; m <= top; m++) {
        ways[m][0] = m * ways[m - 1][0];
        for (int f = 1; f <= m; f++) ways[m][f] = ways[m][f - 1] - ways[m - 1][f - 1];
    }
    if (n <= top && ways[n][n] < x) return 0;
    int low = 1;
    for (int hook = 1; hook <= n; hook++) {
        int left = n - hook, bell = 0;
        while (used[low]) low++;
        if (left > top) {
            bell = low;
            if (bell == hook) {
                bell++;
                while (used[bell]) bell++;
            }
        } else {
            int free_bells[21], count = 0, later = 0;
            for (int b = low; b <= n; b++)
                if (!used[b]) {
                    free_bells[count++] = b;
                    if (b > hook) later++;
                }
            for (int i = 0; i < count; i++) {
                if (free_bells[i] == hook) continue;
                bell = free_bells[i];
                long long block = ways[left][later - (bell > hook)];
                if (x <= block) break;
                x -= block;
            }
        }
        used[bell] = 1;
        order[hook - 1] = bell;
    }
    return 1;
}

int main(void) {
    static int order[100005];
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    if (!xth_order(n, x, order)) {
        printf("-1\n");
        return 0;
    }
    for (int i = 0; i < n; i++) printf("%d%c", order[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
