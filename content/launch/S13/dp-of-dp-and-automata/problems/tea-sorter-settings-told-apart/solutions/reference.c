#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lamp[s] is 0 or 1; go[s][j] is the next setting (all from 0). Returns the sum and writes never. */
long long tell_apart(int n, int m, const int* lamp, int go[][3], long long* never) {
    int side = n > 2 ? n : 2;
    int* id = (int*)calloc((size_t)side * side, sizeof(int));
    int* stamp = (int*)calloc((size_t)side * side, sizeof(int));
    int* group = (int*)malloc(n * sizeof(int));
    int* fresh = (int*)malloc(n * sizeof(int));
    long long* members = (long long*)malloc(side * sizeof(long long));
    for (int s = 0; s < n; s++) group[s] = lamp[s];
    long long last = -1, sum = 0;
    int rounds = 0, clock_now = 0;
    while (1) {
        for (int g = 0; g < side; g++) members[g] = 0;
        for (int s = 0; s < n; s++) members[group[s]]++;
        long long pairs = 0;
        for (int g = 0; g < side; g++) pairs += members[g] * (members[g] - 1) / 2;
        if (pairs == last) break;
        last = pairs;
        sum += pairs;
        rounds++;
        for (int s = 0; s < n; s++) fresh[s] = group[s];
        for (int j = 0; j < m; j++) {
            int used = 0;
            clock_now++;
            for (int s = 0; s < n; s++) {
                int key = fresh[s] * side + group[go[s][j]];
                if (stamp[key] != clock_now) {
                    stamp[key] = clock_now;
                    id[key] = used++;
                }
                fresh[s] = id[key];
            }
        }
        for (int s = 0; s < n; s++) group[s] = fresh[s];
    }
    free(id);
    free(stamp);
    free(group);
    free(fresh);
    free(members);
    *never = last;
    return sum - last * rounds;
}

int main(void) {
    int n, m;
    static int lamp[1000], go[1000][3];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int s = 0; s < n; s++) scanf("%d", &lamp[s]);
    for (int s = 0; s < n; s++)
        for (int j = 0; j < m; j++) {
            scanf("%d", &go[s][j]);
            go[s][j]--;
        }
    long long never;
    long long sum = tell_apart(n, m, lamp, go, &never);
    printf("%lld %lld\n", sum, never);
    return 0;
}
