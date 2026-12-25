#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE (1 << 17)
static int number[SIZE + 1];
static long long total[SIZE + 1];

static void change(int v, int sign) {
    for (int i = v; i <= SIZE; i += i & -i) {
        number[i] += sign;
        total[i] += (long long)sign * v;
    }
}

static long long smallest(int c) {
    int at = 0;
    long long got = 0;
    for (int step = SIZE; step; step >>= 1) {
        int nxt = at + step;
        if (nxt <= SIZE && number[nxt] < c) {
            at = nxt;
            c -= number[nxt];
            got += total[nxt];
        }
    }
    return got + (long long)c * (at + 1);
}

int longest_fair(int n, int t, long long d, const int* w) {
    int left = 0, best = 0;
    long long inside = 0;
    for (int right = 0; right < n; right++) {
        change(w[right], 1);
        inside += w[right];
        int length = right - left + 1;
        while (length > t) {
            long long gap = inside - smallest(length - t) - smallest(t);
            if (gap <= d) break;
            change(w[left], -1);
            inside -= w[left];
            left++;
            length--;
        }
        if (length >= t && length > best) best = length;
    }
    return best;
}

int main(void) {
    int n, t;
    long long d;
    if (scanf("%d %d %lld", &n, &t, &d) != 3) return 0;
    static int w[30005];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", longest_fair(n, t, d, w));
    return 0;
}
