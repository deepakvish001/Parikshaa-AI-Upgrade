#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Kitchen j can use crate i if bit j of c[i] is 1. Return the shortest length, or -1. */
int shortest_load(const int* need, int m, const int* c, int n) {
    int size = 1 << m;
    long long want[16] = {0}, have[16] = {0};
    for (int group = 1; group < size; group++)
        for (int j = 0; j < m; j++)
            if (group >> j & 1) want[group] += need[j];
    int lacking = size - 1, best = -1, left = 0;
    for (int right = 0; right < n; right++) {
        for (int group = 1; group < size; group++)
            if (group & c[right]) {
                if (++have[group] == want[group]) lacking--;
            }
        while (lacking == 0) {
            int length = right - left + 1;
            if (best < 0 || length < best) best = length;
            for (int group = 1; group < size; group++)
                if (group & c[left]) {
                    if (have[group] == want[group]) lacking++;
                    have[group]--;
                }
            left++;
        }
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int need[4];
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &need[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%d\n", shortest_load(need, m, c, n));
    free(c);
    return 0;
}
