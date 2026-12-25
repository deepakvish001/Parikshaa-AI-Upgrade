#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SPOTS 20005
#define ARROWS 40005
int out_start[SPOTS], out_list[ARROWS], in_start[SPOTS], in_list[ARROWS];
int value[SPOTS], unsure[SPOTS], left_over[SPOTS], ready[SPOTS], found[SPOTS], used_by[SPOTS];
char is_ready[SPOTS], can_return[SPOTS];
long long many[SPOTS];

/* the spots to[i], grouped by from[i] */
void group(int n, int m, const int* from, const int* to, int* start, int* list) {
    for (int i = 0; i < m; i++) start[from[i] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    int* next_place = (int*)malloc((n + 2) * sizeof(int));
    memcpy(next_place, start, (n + 2) * sizeof(int));
    for (int i = 0; i < m; i++) list[next_place[from[i]]++] = to[i];
    free(next_place);
}

/* Arrow i goes from a[i] to b[i]. Write first wins, second wins and draws to answer. */
void count_starts(int n, int m, const int* a, const int* b, long long* answer) {
    group(n, m, a, b, out_start, out_list);
    group(n, m, b, a, in_start, in_list);
    int ready_count = n, level = 0;
    for (int v = 1; v <= n; v++) {
        value[v] = -1;
        unsure[v] = out_start[v + 1] - out_start[v];
        ready[v - 1] = v;
    }
    while (ready_count > 0) {
        int found_count = 0;
        memset(is_ready, 0, sizeof is_ready);
        memset(can_return, 0, sizeof can_return);
        memcpy(left_over, unsure, sizeof unsure);
        for (int i = 0; i < ready_count; i++) {
            is_ready[ready[i]] = 1;
            if (unsure[ready[i]] == 0) found[found_count++] = ready[i];
        }
        for (int i = 0; i < found_count; i++) {
            int v = found[i];
            value[v] = level;
            for (int j = in_start[v]; j < in_start[v + 1]; j++) {
                int u = in_list[j];
                if (value[u] >= 0 || can_return[u]) continue;
                can_return[u] = 1;
                for (int k = in_start[u]; k < in_start[u + 1]; k++) {
                    int w = in_list[k];
                    if (--left_over[w] == 0 && is_ready[w] && !can_return[w] && value[w] < 0) found[found_count++] = w;
                }
            }
        }
        for (int i = 0; i < found_count; i++)
            for (int j = in_start[found[i]]; j < in_start[found[i] + 1]; j++) unsure[in_list[j]]--;
        int kept = 0;
        for (int i = 0; i < ready_count; i++)
            if (can_return[ready[i]]) ready[kept++] = ready[i];
        ready_count = kept;
        level++;
    }
    long long calm = 0, first = 0, second = 0;
    for (int v = 1; v <= n; v++) {
        if (value[v] >= 0) {
            many[value[v]]++;
            calm++;
        }
    }
    for (int g = 0; g < level; g++) second += many[g] * many[g];
    first = calm * calm - second;
    for (int v = 1; v <= n; v++) {
        if (value[v] >= 0) continue;
        for (int j = out_start[v]; j < out_start[v + 1]; j++) {
            int g = value[out_list[j]];
            if (g >= 0 && used_by[g] != v) {
                used_by[g] = v;
                first += 2 * many[g];
            }
        }
    }
    answer[0] = first;
    answer[1] = second;
    answer[2] = (long long)n * n - first - second;
}

int main(void) {
    static int a[40005], b[40005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &a[i], &b[i]) != 2) return 0;
    long long answer[3];
    count_starts(n, m, a, b, answer);
    printf("%lld %lld %lld\n", answer[0], answer[1], answer[2]);
    return 0;
}
