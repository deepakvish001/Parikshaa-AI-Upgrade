#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* f[i] is the number nurse i calls; f[0] is unused. */
int most_informed(int n, const int* f) {
    int* extra = malloc((size_t)(n + 1) * sizeof(int)); /* -1 unknown, -2 on the path */
    int* path = malloc((size_t)(n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) extra[i] = -1;
    int at = 1, known = 0;
    while (extra[at] == -1) {
        extra[at] = 0;
        known++;
        at = f[at];
    }
    int best = 0;
    for (int start = 2; start <= n; start++) {
        int size = 0;
        at = start;
        while (extra[at] == -1) {
            extra[at] = -2;
            path[size++] = at;
            at = f[at];
        }
        if (extra[at] == -2) {
            int cut = 0;
            while (path[cut] != at) cut++;
            for (int i = cut; i < size; i++) extra[path[i]] = size - cut;
            size = cut;
        }
        int more = extra[at];
        for (int i = size - 1; i >= 0; i--) extra[path[i]] = ++more;
        if (extra[start] > best) best = extra[start];
    }
    free(extra);
    free(path);
    return known + best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* f = calloc((size_t)(n + 1), sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &f[i]);
    printf("%d\n", most_informed(n, f));
    free(f);
    return 0;
}
