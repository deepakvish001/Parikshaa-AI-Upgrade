#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* c has the n colours in order. Returns the number of sellable stretches. */
long long count_sellable(int n, const int* c) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    for (int i = n; i >= 1; i--) {
        next[i] = head[c[i - 1]];
        head[c[i - 1]] = i;
    }
    long long bad = 0;
    int* seen = (int*)calloc(2 * n + 6, sizeof(int));
    int* firsts = (int*)calloc(n + 1, sizeof(int));
    int* lasts = (int*)calloc(n + 1, sizeof(int));
    int* sizes = (int*)calloc(n + 1, sizeof(int));
    for (int colour = 1; colour <= n; colour++) {
        int depth = 0;
        for (int p = head[colour]; p != 0; p = next[p]) {
            int first = p, last = p, size = 1;
            while (depth > 0 && lasts[depth - 1] + sizes[depth - 1] + 1 >= first - size) {
                depth--;
                first = firsts[depth];
                size += sizes[depth];
            }
            firsts[depth] = first;
            lasts[depth] = last;
            sizes[depth] = size;
            depth++;
        }
        for (int b = 0; b < depth; b++) {
            int low = firsts[b] - sizes[b] > 1 ? firsts[b] - sizes[b] : 1;
            int high = lasts[b] + sizes[b] < n ? lasts[b] + sizes[b] : n;
            int start = high - low + 2, at = start, top = start, bottom = start;
            long long less = 0, other = 0;
            seen[at] = 1;
            for (int i = low; i <= high; i++) {
                if (c[i - 1] == colour) {
                    long long up = less + seen[at];
                    less = other;
                    other = up;
                    at++;
                } else {
                    long long down = other - seen[at - 1];
                    other = less;
                    less = down;
                    at--;
                }
                bad += less;
                seen[at]++;
                if (at > top) top = at;
                if (at < bottom) bottom = at;
            }
            for (int t = bottom; t <= top; t++) seen[t] = 0;
        }
    }
    free(head);
    free(next);
    free(seen);
    free(firsts);
    free(lasts);
    free(sizes);
    return (long long)(n / 2) * ((n + 1) / 2) - bad;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_sellable(n, c));
    free(c);
    return 0;
}
