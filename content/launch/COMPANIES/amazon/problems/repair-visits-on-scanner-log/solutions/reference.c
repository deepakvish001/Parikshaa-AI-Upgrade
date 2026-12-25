#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_stretch(const char* log, int m, int k) {
    int n = strlen(log);
    int* run_end = (int*)calloc(n, sizeof(int));
    for (int i = n - 1; i >= 0; i--)
        if (log[i] == '1') run_end[i] = i + 1 < n && log[i + 1] == '1' ? run_end[i + 1] : i;
    int left = 0, visits = 0, run_start = 0, best = 0;
    for (int right = 0; right < n; right++) {
        if (log[right] == '1') {
            if (right == 0 || log[right - 1] != '1') run_start = right;
            int from = run_start > left ? run_start : left;
            if ((right - from) % m == 0) visits++;
        }
        while (visits > k) {
            if (log[left] == '1') {
                int to = run_end[left] < right ? run_end[left] : right;
                if ((to - left) % m == 0) visits--;
            }
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    free(run_end);
    return best;
}

int main(void) {
    int m, k;
    static char log[200005];
    if (scanf("%d %d %200000s", &m, &k, log) != 3) return 0;
    printf("%d\n", longest_stretch(log, m, k));
    return 0;
}
