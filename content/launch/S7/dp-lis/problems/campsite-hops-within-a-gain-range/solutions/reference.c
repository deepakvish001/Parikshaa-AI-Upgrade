#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return x < y ? -1 : x > y;
}

/* Number of sorted values that are smaller than x. */
static int below(const int* a, int size, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* The largest number of halts. */
int most_halts(int n, int lo, int hi, const int* h) {
    static int heights[100005], tree[200010];
    for (int i = 0; i < n; i++) heights[i] = h[i];
    qsort(heights, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || heights[size - 1] != heights[i]) heights[size++] = heights[i];
    int answer = 0;
    for (int i = 0; i < n; i++) {
        int x = h[i];
        int left = below(heights, size, (long long)x - hi) + size;
        int right = below(heights, size, (long long)x - lo + 1) + size;
        int before = 0;
        for (; left < right; left /= 2, right /= 2) {
            if (left & 1) {
                if (tree[left] > before) before = tree[left];
                left++;
            }
            if (right & 1) {
                --right;
                if (tree[right] > before) before = tree[right];
            }
        }
        int length = before + 1;
        if (length > answer) answer = length;
        for (int at = below(heights, size, x) + size; at > 0; at /= 2)
            if (tree[at] < length) tree[at] = length;
    }
    return answer;
}

int main(void) {
    int n, lo, hi;
    static int h[100005];
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", most_halts(n, lo, hi, h));
    return 0;
}
