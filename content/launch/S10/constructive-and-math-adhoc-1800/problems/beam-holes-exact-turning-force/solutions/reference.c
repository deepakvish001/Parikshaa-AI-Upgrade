#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fills res with the weights for holes 1..n and returns n, or writes -1 and returns 1. */
int place_stones(int n, long long t, int* res) {
    long long least = 1LL * n * (n + 1) * (n + 2) / 6;
    long long most = 1LL * n * (n + 1) * (2 * n + 1) / 6;
    if (t >= least && t <= most) {
        int low = 1, s = n;
        while (s > 4) {
            long long rest = t - 1LL * s * s;
            if (rest >= 1LL * (s - 1) * s * (s + 1) / 6) {
                res[s - 1] = low + s - 1;
                t = rest;
            } else {
                res[s - 1] = low;
                low++;
                t -= 1LL * s * (s + 1) / 2;
            }
            s--;
        }
        int codes = 1;
        for (int i = 0; i < s; i++) codes *= s;
        for (int code = 0; code < codes; code++) {
            int value = code, seen = 0, good = 1, pick[4];
            long long total = 0;
            for (int i = 0; i < s; i++) {
                int d = value % s;
                value /= s;
                if (seen >> d & 1) good = 0;
                seen |= 1 << d;
                pick[i] = d + 1;
                total += 1LL * (i + 1) * (d + 1);
            }
            if (good && total == t) {
                for (int i = 0; i < s; i++) res[i] = low + pick[i] - 1;
                return n;
            }
        }
    }
    res[0] = -1;
    return 1;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    int* res = (int*)malloc((n + 1) * sizeof(int));
    int count = place_stones(n, t, res);
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", res[i]);
    printf("\n");
    free(res);
    return 0;
}
