#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the first and last number of every run and returns the number of runs. */
int short_log(int n, const int* posts, int* first, int* last) {
    int runs = 0, start = 0;
    for (int i = 0; i < n; i++) {
        if (i + 1 == n || posts[i + 1] != (long long)posts[i] + 1) {
            first[runs] = posts[start];
            last[runs] = posts[i];
            runs++;
            start = i + 1;
        }
    }
    return runs;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* posts = (int*)malloc((n + 1) * sizeof(int));
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* last = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &posts[i]);
    int runs = short_log(n, posts, first, last);
    printf("%d\n", runs);
    for (int i = 0; i < runs; i++) {
        if (first[i] == last[i]) printf("%d\n", first[i]);
        else printf("%d..%d\n", first[i], last[i]);
    }
    free(posts);
    free(first);
    free(last);
    return 0;
}
