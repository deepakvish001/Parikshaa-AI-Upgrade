#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the bed that the patient of bed i moves to. Returns the largest loop size. */
int largest_loop(int n, const int* a) {
    char* seen = (char*)calloc(n, 1);
    int best = 0;
    for (int start = 0; start < n; start++) {
        int at = start, size = 0;
        while (!seen[at]) {
            seen[at] = 1;
            size++;
            at = a[at];
        }
        if (size > best) best = size;
    }
    free(seen);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", largest_loop(n, a));
    free(a);
    return 0;
}
