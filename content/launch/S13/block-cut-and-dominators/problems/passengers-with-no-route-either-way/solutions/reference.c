#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Step i adds the station i + 3 between a[i] and b[i]. Writes the total of the station i + 3 into total[i]. */
void unrelated_passengers(int n, const int* a, const int* b, const int* w, long long* total) {
    int size = n + 2;
    int* after = (int*)calloc(size + 1, sizeof(int));  /* the first list, forwards */
    int* before = (int*)calloc(size + 1, sizeof(int)); /* the second list, backwards */
    int* place = (int*)calloc(size + 1, sizeof(int));
    long long* people = (long long*)calloc(size + 1, sizeof(long long));
    long long* earlier = (long long*)calloc(size + 1, sizeof(long long));
    long long* tree = (long long*)calloc(size + 1, sizeof(long long));
    after[1] = 2;
    before[2] = 1;
    for (int i = 0; i < n; i++) {
        int fresh = i + 3;
        people[fresh] = w[i];
        after[fresh] = after[a[i]];
        after[a[i]] = fresh;
        before[fresh] = before[b[i]];
        before[b[i]] = fresh;
    }
    long long run = 0, seen = 0;
    int left = size;
    for (int v = 2; v; v = before[v]) {
        place[v] = left--;
        run += people[v];
    }
    for (int v = 2; v; v = before[v]) {
        run -= people[v];
        earlier[v] = run; /* passengers before v in the second list */
    }
    for (int v = 1; v; v = after[v]) {
        long long both = 0; /* passengers before v in both lists */
        for (int i = place[v]; i > 0; i &= i - 1) both += tree[i];
        if (v > 2) total[v - 3] = seen + earlier[v] - 2 * both;
        for (int i = place[v]; i <= size; i += i & -i) tree[i] += people[v];
        seen += people[v];
    }
    free(after);
    free(before);
    free(place);
    free(people);
    free(earlier);
    free(tree);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    long long* total = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    unrelated_passengers(n, a, b, w, total);
    for (int i = 0; i < n; i++) printf("%lld\n", total[i]);
    free(a);
    free(b);
    free(w);
    free(total);
    return 0;
}
