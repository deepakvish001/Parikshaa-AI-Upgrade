#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int a;
    long long d, w;
} Group;

/* seats[1..m]. Returns the largest number of people. */
long long most_passengers(int n, int m, const long long* seats, const Group* groups) {
    int* first = (int*)malloc((m + 1) * sizeof(int));
    int* after = (int*)malloc((n + 1) * sizeof(int));
    for (int j = 0; j <= m; j++) first[j] = -1;
    for (int i = 0; i < n; i++) {
        after[i] = first[groups[i].a];
        first[groups[i].a] = i;
    }
    long long* best = (long long*)calloc(m + 2, sizeof(long long));
    long long* step = (long long*)malloc((m + 4) * sizeof(long long));
    for (int j = m; j >= 1; j--) {
        int size = m - j + 1;
        best[size] = best[size - 1];
        for (int k = size - 1; k >= 0; k--) {
            best[k] += seats[j];
            if (k > 0 && best[k - 1] < best[k]) best[k] = best[k - 1];
        }
        for (int k = 0; k <= size + 2; k++) step[k] = 0;
        for (int i = first[j]; i != -1; i = after[i]) {
            long long d = groups[i].d, w = groups[i].w, full = d / w;
            step[1] += w;
            if (full < size) {
                step[full + 1] += d - full * w - w;
                step[full + 2] -= d - full * w;
            }
        }
        long long grow = 0, total = 0;
        for (int k = 1; k <= size; k++) {
            grow += step[k];
            total += grow;
            best[k] += total;
        }
    }
    long long answer = best[0];
    for (int k = 1; k <= m; k++) if (best[k] < answer) answer = best[k];
    free(first);
    free(after);
    free(best);
    free(step);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* seats = (long long*)calloc(m + 1, sizeof(long long));
    for (int j = 1; j <= m; j++) scanf("%lld", &seats[j]);
    Group* groups = (Group*)malloc(n * sizeof(Group));
    for (int i = 0; i < n; i++) scanf("%d %lld %lld", &groups[i].a, &groups[i].d, &groups[i].w);
    printf("%lld\n", most_passengers(n, m, seats, groups));
    free(seats);
    free(groups);
    return 0;
}
