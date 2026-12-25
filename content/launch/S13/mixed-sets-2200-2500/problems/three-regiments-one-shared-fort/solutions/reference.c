#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int low[17][70001];

static long long trios(long long a) { return a * (a - 1) * (a - 2) / 6; }

/* road[i] < i is joined to i for i = 2..n, g[1..n] are the regiments. Returns the count. */
long long meeting_trios(int n, const int* road, const int* g) {
    int* below = (int*)malloc((n + 1) * sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* free_turn = (int*)malloc((n + 1) * sizeof(int));
    int* turn = (int*)malloc(n * sizeof(int));
    int* last = (int*)malloc((n + 1) * sizeof(int));
    int* top = (int*)malloc((n + 1) * sizeof(int));
    long long* roads = (long long*)calloc(n, sizeof(long long));
    long long* tops = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i <= n; i++) below[i] = free_turn[i] = 1, last[i] = -1;
    for (int i = n; i > 1; i--) below[road[i]] += below[i];
    for (int i = 2; i <= n; i++) {
        int p = road[i];
        place[i] = free_turn[p];
        free_turn[p] += below[i];
        free_turn[i] = place[i] + 1;
        low[0][place[i]] = place[p];
    }
    for (int i = 1; i <= n; i++) turn[place[i]] = g[i];
    for (int j = 0; (2 << j) <= n; j++)
        for (int t = 0; t + (2 << j) <= n; t++) {
            int x = low[j][t], y = low[j][t + (1 << j)];
            low[j + 1][t] = x < y ? x : y;
        }
    for (int t = 0; t < n; t++) {
        int r = turn[t];
        roads[t]++;
        if (last[r] < 0) {
            top[r] = t;
        } else {
            int j = 31 - __builtin_clz(t - last[r]);
            int x = low[j][last[r] + 1], y = low[j][t + 1 - (1 << j)];
            int meet = x < y ? x : y;
            roads[meet]--;
            if (meet < top[r]) top[r] = meet;
        }
        last[r] = t;
    }
    for (int r = 1; r <= n; r++)
        if (last[r] >= 0) {
            roads[top[r]]--;
            tops[top[r]]++;
        }
    long long answer = 0;
    for (int t = n - 1; t >= 0; t--) {
        if (t > 0) roads[low[0][t]] += roads[t];
        answer += trios(roads[t] + tops[t]) - trios(roads[t]);
    }
    free(below);
    free(place);
    free(free_turn);
    free(turn);
    free(last);
    free(top);
    free(roads);
    free(tops);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* road = (int*)calloc(n + 1, sizeof(int));
    int* g = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &road[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &g[i]);
    printf("%lld\n", meeting_trios(n, road, g));
    free(road);
    free(g);
    return 0;
}
