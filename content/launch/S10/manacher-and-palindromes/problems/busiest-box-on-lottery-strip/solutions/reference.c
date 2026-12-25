#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest load and writes how many boxes have it. */
long long busiest_box(const char* s, int* boxes) {
    int n = strlen(s), m = 2 * n + 1;
    char* t = (char*)malloc(m);
    int* d = (int*)malloc(m * sizeof(int));
    long long* change = (long long*)calloc(n + 3, sizeof(long long));
    for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s[i / 2];
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = 0;
        if (i <= right) k = d[left + right - i] < right - i ? d[left + right - i] : right - i;
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
        int first = (i - k) / 2, last = first + k - 1, half = (k + 1) / 2;
        change[first] += 1;
        change[first + half] -= 1;
        change[last - half + 2] -= 1;
        change[last + 2] += 1;
    }
    long long slope = 0, load = 0, best = 0;
    *boxes = 0;
    for (int x = 0; x < n; x++) {
        slope += change[x];
        load += slope;
        if (load > best) best = load, *boxes = 0;
        if (load == best) (*boxes)++;
    }
    free(t);
    free(d);
    free(change);
    return best;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    int boxes;
    long long best = busiest_box(s, &boxes);
    printf("%lld %d\n", best, boxes);
    return 0;
}
