#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i] is the window of booth i+1. Returns the count modulo 1000000007. */
int count_orders(int n, const int* a, const int* b) {
    const int MOD = 1000000007;
    int* row = (int*)calloc(n, sizeof(int));
    for (int length = 1; length <= n; length++) {
        for (int left = 0; left + length <= n; left++) {
            int right = left + length - 1;
            int l = a[left] <= length && length <= b[left];
            int r = a[right] <= length && length <= b[right];
            long long ways = 0;
            if (length == 1) {
                ways = l;
            } else {
                if (l) ways = row[left + 1];
                if (r) ways += row[left];
            }
            row[left] = (int)(ways % MOD);
        }
    }
    int answer = row[0];
    free(row);
    return answer;
}

int main(void) {
    int n;
    static int a[2505], b[2505];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", count_orders(n, a, b));
    return 0;
}
