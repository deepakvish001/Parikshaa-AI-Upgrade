#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[i] for i = 1..n. Writes the holder and the number of different holders. */
void after_passes(int n, const int* to, int s, long long k, int* holder, int* held) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int m = 0, at = s;
    while (first[at] == 0) {
        order[m++] = at;
        first[at] = m;
        at = to[at];
    }
    if (k < m) {
        *holder = order[k];
        *held = (int)k + 1;
    } else {
        int start = first[at] - 1;
        *holder = order[start + (k - start) % (m - start)];
        *held = m;
    }
    free(first);
    free(order);
}

int main(void) {
    int n, s;
    long long k;
    if (scanf("%d %d %lld", &n, &s, &k) != 3) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    int holder, held;
    after_passes(n, to, s, k, &holder, &held);
    printf("%d %d\n", holder, held);
    free(to);
    return 0;
}
