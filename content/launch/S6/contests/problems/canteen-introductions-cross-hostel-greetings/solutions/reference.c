#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 22)

static long long slot_key[SLOTS];
static int slot_value[SLOTS];

/* The place of (circle, hostel) in one shared hash table. */
static int* tally_of(int circle, int hostel) {
    long long key = (long long)circle * 100000 + hostel;
    unsigned long long at = ((unsigned long long)key * 11400714819323198485ULL) >> 42;
    while (slot_key[at] != 0 && slot_key[at] != key) at = (at + 1) & (SLOTS - 1);
    slot_key[at] = key;
    return &slot_value[at];
}

static int find_root(int* up, int v) {
    while (up[v] != v) {
        up[v] = up[up[v]];
        v = up[v];
    }
    return v;
}

/* hostel[i] is the hostel of student i + 1. Writes the total after each introduction into result. */
void greeting_counts(int n, const int* hostel, int m, const int* a, const int* b, long long* result) {
    int* up = (int*)malloc(n * sizeof(int));
    int* size = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(n * sizeof(int));
    int* last = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        up[i] = i;
        size[i] = 1;
        next[i] = -1;
        last[i] = i;
        *tally_of(i, hostel[i]) = 1;
    }
    long long pairs = 0;
    for (int j = 0; j < m; j++) {
        int x = find_root(up, a[j] - 1), y = find_root(up, b[j] - 1);
        if (x != y) {
            if (size[x] < size[y]) {
                int t = x;
                x = y;
                y = t;
            }
            long long same = 0;
            for (int v = y; v >= 0; v = next[v]) same += *tally_of(x, hostel[v]);
            for (int v = y; v >= 0; v = next[v]) *tally_of(x, hostel[v]) += 1;
            pairs += (long long)size[x] * size[y] - same;
            size[x] += size[y];
            up[y] = x;
            next[last[x]] = y;
            last[x] = last[y];
        }
        result[j] = 2 * pairs;
    }
    free(up);
    free(size);
    free(next);
    free(last);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* hostel = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    long long* result = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &hostel[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    greeting_counts(n, hostel, m, a, b, result);
    for (int j = 0; j < m; j++) printf("%lld\n", result[j]);
    free(hostel);
    free(a);
    free(b);
    free(result);
    return 0;
}
