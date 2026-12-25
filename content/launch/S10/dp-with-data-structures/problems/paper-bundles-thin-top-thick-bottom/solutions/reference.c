#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_bindings(int n, const int* t) {
    static int starts[100005], taller[100005];
    static long long running[100006], ways[100005];
    const long long MOD = 1000000007;
    int size = 0, high = 0;
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        int x = t[i - 1];
        while (size > 0 && t[starts[size - 1] - 1] > x) size--;
        while (high > 0 && t[taller[high - 1] - 1] <= x) high--;
        int wall = high == 0 ? 0 : taller[high - 1];
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (starts[mid] <= wall) lo = mid + 1;
            else hi = mid;
        }
        ways[i] = (running[size] - running[lo] + MOD) % MOD;
        starts[size] = i;
        running[size + 1] = (running[size] + ways[i - 1]) % MOD;
        size++;
        taller[high++] = i;
    }
    return (int)ways[n];
}

int main(void) {
    static int t[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &t[i]) != 1) return 0;
    printf("%d\n", count_bindings(n, t));
    return 0;
}
