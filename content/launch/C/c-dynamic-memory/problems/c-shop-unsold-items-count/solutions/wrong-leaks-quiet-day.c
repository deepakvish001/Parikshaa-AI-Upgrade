#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int held = 0;

/* take(0) gives NULL and counts nothing */
void *take(size_t bytes) {
    if (bytes == 0) return NULL;
    void *p = malloc(bytes);
    if (p == NULL) exit(1);
    held++;
    memset(p, 0x5A, bytes); /* a new block holds junk */
    return p;
}

/* like calloc: every byte starts as 0 */
void *take_zeroed(size_t count, size_t size) {
    if (count == 0 || size == 0) return NULL;
    void *p = calloc(count, size);
    if (p == NULL) exit(1);
    held++;
    return p;
}

/* give_back(NULL) does nothing */
void give_back(void *p) {
    if (p == NULL) return;
    held--;
    free(p);
}

int day_report(int n, const int *sale, int q, int *best) {
    int *count = take_zeroed((size_t)n, sizeof *count);
    for (int i = 0; i < q; i++) count[sale[i] - 1]++;
    int unsold = 0, top = 0;
    *best = 0;
    if (q == 0) return n;
    for (int i = 0; i < n; i++) {
        if (count[i] == 0) unsold++;
        if (count[i] > top) {
            top = count[i];
            *best = i + 1;
        }
    }
    give_back(count);
    return unsold;
}

int main(void) {
    int t;
    static int sale[10000];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, q, best;
        if (scanf("%d %d", &n, &q) != 2) return 0;
        for (int i = 0; i < q; i++)
            if (scanf("%d", &sale[i]) != 1) return 0;
        int unsold = day_report(n, sale, q, &best);
        printf("%d %d %d\n", unsold, best, held);
    }
    return 0;
}
