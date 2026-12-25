#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* checks holds i, j, size for each of the q checks (1-based starts). Writes x and y of check t to answers[2t], answers[2t+1]. */
void compare_windows(int n, const int* colours, int q, const int* checks, int* answers) {
    static unsigned long long weight[100001], mark[50001];
    static long long ones[50001], squares[50001];
    unsigned long long seed = (unsigned long long)time(NULL) ^ 0x9E3779B97F4A7C15ULL;
    for (int v = 0; v <= 100000; v++) {
        seed += 0x9E3779B97F4A7C15ULL;
        unsigned long long z = seed;
        z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
        z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
        weight[v] = z ^ (z >> 31);
    }
    for (int p = 0; p < n; p++) {
        long long v = colours[p];
        ones[p + 1] = ones[p] + v;
        squares[p + 1] = squares[p] + v * v;
        mark[p + 1] = mark[p] + weight[v];
    }
    for (int t = 0; t < q; t++) {
        int a = checks[3 * t] - 1, b = checks[3 * t + 1] - 1, size = checks[3 * t + 2];
        long long d1 = ones[a + size] - ones[a] - ones[b + size] + ones[b];
        long long d2 = squares[a + size] - squares[a] - squares[b + size] + squares[b];
        unsigned long long h = mark[a + size] - mark[a] - mark[b + size] + mark[b];
        int rx = -1, ry = -1;
        if (d1 == 0) {
            if (d2 == 0 && h == 0) rx = ry = 0;
        } else if (d2 % d1 == 0) {
            long long total = d2 / d1, x = (total + d1) / 2, y = total - x;
            if ((total + d1) % 2 == 0 && x >= 1 && x <= 100000 && y >= 1 && y <= 100000 && h == weight[x] - weight[y])
                rx = (int)x, ry = (int)y;
        }
        answers[2 * t] = rx;
        answers[2 * t + 1] = ry;
    }
}

int main(void) {
    static int colours[50000], checks[90000], answers[60000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int p = 0; p < n; p++) scanf("%d", &colours[p]);
    for (int t = 0; t < 3 * q; t++) scanf("%d", &checks[t]);
    compare_windows(n, colours, q, checks, answers);
    for (int t = 0; t < q; t++) printf("%d %d\n", answers[2 * t], answers[2 * t + 1]);
    return 0;
}
