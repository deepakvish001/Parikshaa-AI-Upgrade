#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the length (or -1) and writes the start, counted from 1. */
int audit_stretch(int n, int k, int m, const int* code, int* start) {
    int* have = (int*)calloc(100001, sizeof(int));
    int ready = 0, left = 0, best = -1;
    *start = 0;
    for (int right = 0; right < n; right++) {
        have[code[right]]++;
        if (have[code[right]] == m) ready++;
        while (ready >= k) {
            if (best < 0 || right - left + 1 < best) {
                best = right - left + 1;
                *start = left + 1;
            }
            if (have[code[left]] == m) ready--;
            have[code[left]]--;
            left++;
        }
    }
    free(have);
    return best;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* code = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &code[i]);
    int start;
    int length = audit_stretch(n, k, m, code, &start);
    if (length < 0) printf("-1\n");
    else printf("%d %d\n", length, start);
    free(code);
    return 0;
}
