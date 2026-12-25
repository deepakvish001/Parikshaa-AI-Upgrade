#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* winner[i] won match i + 1. Query i is (t[i], l[i], k[i]). Writes q answers. */
void win_matches(int n, const int* winner, int q, const int* t, const int* l, const int* k, int* answers) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    int* days = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) start[winner[i] + 1]++;
    for (int team = 1; team <= n + 1; team++) start[team] += start[team - 1];
    for (int i = 0; i < n; i++) {
        int team = winner[i];
        days[start[team] + fill[team]++] = i + 1;
    }
    for (int i = 0; i < q; i++) {
        int low = start[t[i]], high = start[t[i] + 1], end = high;
        while (low < high) {
            int mid = (low + high) / 2;
            if (days[mid] < l[i]) low = mid + 1;
            else high = mid;
        }
        int at = low + k[i] - 1;
        answers[i] = at < end ? days[at] : -1;
    }
    free(start);
    free(fill);
    free(days);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* winner = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &winner[i]);
    int* t = (int*)malloc(q * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &l[i], &k[i]);
    win_matches(n, winner, q, t, l, k, answers);
    for (int i = 0; i < q; i++) printf("%d ", answers[i]);
    printf("\n");
    return 0;
}
