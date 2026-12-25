#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define UNIT 65536LL

static long long prefix[50005], best[50005], key[50005];
static int window_at[50005];

long long run(int n, long long price, int lo, int hi, int c) {
    long long bonus = 1 - price * UNIT;
    int head = 0, tail = 0;
    for (int i = 1; i <= n; i++) {
        long long top = best[i - 1];
        int s = i - lo;
        if (s >= 0) {
            key[s] = best[s > c ? s - c : 0] - prefix[s];
            while (tail > head && key[window_at[tail - 1]] <= key[s]) tail--;
            window_at[tail++] = s;
        }
        if (tail > head && window_at[head] < i - hi) head++;
        if (tail > head && key[window_at[head]] + prefix[i] + bonus > top) top = key[window_at[head]] + prefix[i] + bonus;
        best[i] = top;
    }
    return best[n];
}

/* Returns the largest total of exactly k firings. It is called only when they fit. */
long long best_firings(int n, const int* v, int k, int lo, int hi, int c) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
