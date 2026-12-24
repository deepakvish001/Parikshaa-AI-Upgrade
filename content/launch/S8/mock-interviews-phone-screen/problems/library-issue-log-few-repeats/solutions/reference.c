#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* book is the issue log. Returns the longest length and writes its start (from 1). */
int longest_run(int n, int k, const int* book, int* start) {
    static int inside[100001];
    int repeats = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        if (inside[book[right]] > 0) repeats++;
        inside[book[right]]++;
        while (repeats > k) {
            inside[book[left]]--;
            if (inside[book[left]] > 0) repeats--;
            left++;
        }
        if (right - left + 1 > best) {
            best = right - left + 1;
            *start = left + 1;
        }
    }
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* book = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &book[i]);
    int start = 0;
    int length = longest_run(n, k, book, &start);
    printf("%d %d\n", length, start);
    free(book);
    return 0;
}
