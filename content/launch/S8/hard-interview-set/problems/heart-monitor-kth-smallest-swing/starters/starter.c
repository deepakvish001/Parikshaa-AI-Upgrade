#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long windows_within(const int* a, int n, int limit, int* high, int* low) {
    int left = 0, hf = 0, hb = 0, lf = 0, lb = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        while (hb > hf && a[high[hb - 1]] <= a[right]) hb--;
        high[hb++] = right;
        while (lb > lf && a[low[lb - 1]] >= a[right]) lb--;
        low[lb++] = right;
        while (a[high[hf]] - a[low[lf]] > limit) {
            left++;
            if (high[hf] < left) hf++;
            if (low[lf] < left) lf++;
        }
        total += right - left + 1;
    }
    return total;
}

int kth_swing(const int* pulse, int n, long long k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
