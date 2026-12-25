#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int best_len, best_at;

static void solve(const char* s, int k, int left, int right) {
    int count[26] = {0};
    for (int i = left; i < right; i++) count[s[i] - 'a']++;
    int clean = 1;
    for (int c = 0; c < 26; c++)
        if (count[c] > 0 && count[c] < k) clean = 0;
    if (clean) {
        if (right - left > best_len) {
            best_len = right - left;
            best_at = left + 1;
        }
        return;
    }
    int begin = left;
    for (int i = left; i <= right; i++) {
        if (i == right || count[s[i] - 'a'] < k) {
            if (i - begin >= k) solve(s, k, begin, i);
            begin = i + 1;
        }
    }
}

/* Writes the length and start of the longest clip whose letters all occur at least k times, 0 0 if none. */
void longest_clip(const char* s, int n, int k, int* length, int* start) {
    best_len = 0;
    best_at = 0;
    if (n >= k) solve(s, k, 0, n);
    *length = best_len;
    *start = best_at;
}

int main(void) {
    static char s[100005];
    int n, k, length, start;
    if (scanf("%d %d %100000s", &n, &k, s) != 3) return 0;
    longest_clip(s, n, k, &length, &start);
    printf("%d %d\n", length, start);
    return 0;
}
