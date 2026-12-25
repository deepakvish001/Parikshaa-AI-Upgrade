#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into starts the first index of every run of length k that occurs twice or more,
   in order of first appearance. Returns how many there are. */
int repeated_runs(const char* s, int k, int* starts) {
    int n = (int)strlen(s);
    int mask = (1 << (2 * k)) - 1;
    int* times = (int*)calloc((size_t)mask + 1, sizeof(int));
    int* order = (int*)malloc((size_t)n * sizeof(int));
    int size = 0, code = 0;
    for (int i = 0; i < n; i++) {
        int v = s[i] == 'R' ? 0 : s[i] == 'G' ? 1 : s[i] == 'B' ? 2 : 3;
        code = ((code << 2) | v) & mask;
        if (i >= k - 1) {
            times[code]++;
            if (times[code] == 1) {
                order[size] = code;
                starts[size++] = i - k + 1;
            }
        }
    }
    int count = 0;
    for (int j = 0; j < size; j++)
        if (times[order[j]] > 1) starts[count++] = starts[j];
    free(times);
    free(order);
    return count;
}

static char shelf[100005];
static int places[100005];

int main(void) {
    int n, k;
    if (scanf("%d %d %100000s", &n, &k, shelf) != 3) return 0;
    int count = repeated_runs(shelf, k, places);
    printf("%d\n", count);
    for (int j = 0; j < count; j++) printf("%.*s\n", k, shelf + places[j]);
    return 0;
}
