#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int choose(int n, int k) {
    if (k < 0 || k > n) return 0;
    long long ways = 1;
    for (int i = 1; i <= k; i++) {
        ways = ways * (n - k + i) / i;
        if (ways > 1000000000LL) ways = 1000000000LL;
    }
    return (int)ways;
}

static int* fresh(int size, int value) {
    int* list = (int*)malloc((size + 1) * sizeof(int));
    for (int i = 0; i <= size; i++) list[i] = value;
    return list;
}

/* first_day holds n children, team after team. Returns the number of the other days.
   *plan gets a new array: the days one after another, in the same form. */
int camp_plan(int n, int k, const int* first_day, int** plan) {
    int groups = n / k, days = choose(n - 1, k - 1), kinds = 1;
    if (k > 1 && k < n) {
        *plan = fresh(days * n, 0);
        for (int d = 1; d < days; d++) {
            for (int g = 0; g < groups; g++) {
                for (int j = 0; j < k; j++) {
                    /* place on the circle, 0 is the child that stands still; pairs fold the circle */
                    int p = k > 2 ? g * k + j : j == 0 ? g : n - 1 - g;
                    (*plan)[(d - 1) * n + g * k + j] = p == 0 ? 0 : (p - 1 + d) % (n - 1) + 1;
                }
            }
        }
        int* call = fresh(n, 0);
        for (int g = 0; g < groups; g++) {
            for (int j = 0; j < k; j++) call[k > 2 ? g * k + j : j == 0 ? g : n - 1 - g] = first_day[g * k + j];
        }
        for (int i = 0; i < (days - 1) * n; i++) (*plan)[i] = call[(*plan)[i]];
        free(call);
        return days - 1;
    }
    int* kind = fresh(days * groups, 0); /* which half team stands at each place of a day */
    int* teams = fresh(days * n, 0);
    int* size = fresh(days * n, 0); /* size[s] = children in half team s */
    int* after = fresh(days, -1);
    int* pick = fresh(days, -1);
    int* queue = fresh(days, 0);
    for (int child = 0; child < n; child++) {
        int m = kinds;
        int *room = fresh(m, 0), *used = fresh(m, 0), *came = fresh(m, 0);
        int *mark = fresh(m, -1), *head = fresh(m, -1), *grown = fresh(m, -1);
        for (int s = 0; s < m; s++) {
            if (size[s] < k) room[s] = choose(n - child - 1, k - 1 - size[s]);
        }
        for (int d = 0; d < days; d++) {
            int best = -1, spare = 0;
            for (int g = 0; g < groups; g++) {
                int s = kind[d * groups + g];
                if (room[s] - used[s] > spare) {
                    best = s;
                    spare = room[s] - used[s];
                }
            }
            pick[d] = best;
            if (best >= 0) {
                used[best]++;
                after[d] = head[best];
                head[best] = d;
            }
        }
        for (int start = 0; start < days; start++) {
            if (pick[start] >= 0) continue;
            int spot = -1, end = 1;
            queue[0] = start;
            for (int i = 0; i < end && spot < 0; i++) {
                for (int g = 0; g < groups; g++) {
                    int s = kind[queue[i] * groups + g];
                    if (mark[s] == start || room[s] == 0) continue;
                    mark[s] = start;
                    came[s] = queue[i];
                    if (used[s] < room[s]) {
                        spot = s;
                        break;
                    }
                    for (int d = head[s]; d >= 0; d = after[d]) queue[end++] = d;
                }
            }
            while (spot >= 0) {
                int d = came[spot], old = pick[d];
                if (old >= 0) {
                    int* link = &head[old];
                    while (*link != d) link = &after[*link];
                    *link = after[d];
                    used[old]--;
                }
                pick[d] = spot;
                used[spot]++;
                after[d] = head[spot];
                head[spot] = d;
                spot = old;
            }
        }
        for (int d = 0; d < days; d++) {
            int s = pick[d], g = 0;
            if (grown[s] < 0) {
                grown[s] = kinds;
                size[kinds++] = size[s] + 1;
            }
            while (kind[d * groups + g] != s) g++;
            kind[d * groups + g] = grown[s];
            teams[d * n + g * k + size[s]] = child;
        }
        free(room);
        free(used);
        free(came);
        free(mark);
        free(head);
        free(grown);
    }
    int* name = fresh(n, 0);
    for (int i = 0; i < n; i++) name[teams[i]] = first_day[i];
    *plan = fresh((days - 1) * n, 0);
    for (int i = 0; i < (days - 1) * n; i++) (*plan)[i] = name[teams[n + i]];
    free(kind);
    free(teams);
    free(size);
    free(after);
    free(pick);
    free(queue);
    free(name);
    return days - 1;
}

int main(void) {
    int n, k, first_day[200];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &first_day[i]) != 1) return 0;
    }
    int* plan;
    int days = camp_plan(n, k, first_day, &plan);
    printf("%d\n", days);
    for (int d = 0; d < days; d++) {
        for (int i = 0; i < n; i++) printf("%d ", plan[d * n + i]);
        printf("\n");
    }
    free(plan);
    return 0;
}
