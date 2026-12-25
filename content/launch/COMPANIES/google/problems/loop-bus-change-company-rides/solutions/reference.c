#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Route i is run by company[i] and passes stops[from[i]] .. stops[from[i + 1] - 1]. */
int min_rides(int n, int m, const int* company, const int* from, const int* stops) {
    if (n == 1) return 0;
    int total = from[m];
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next_ = (int*)malloc((total + 1) * sizeof(int));
    int* route_of = (int*)malloc((total + 1) * sizeof(int));
    for (int s = 0; s <= n; s++) head[s] = -1;
    for (int i = 0; i < m; i++) {
        for (int j = from[i]; j < from[i + 1]; j++) {
            route_of[j] = i;
            next_[j] = head[stops[j]];
            head[stops[j]] = j;
        }
    }
    char* used = (char*)calloc(m + 1, 1);
    char* twice = (char*)calloc(n + 1, 1);
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* q_stop = (int*)malloc((2 * n + 2) * sizeof(int));
    int* q_last = (int*)malloc((2 * n + 2) * sizeof(int));
    int* q_rides = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int s = 0; s <= n; s++) first[s] = -1;
    first[1] = 0;
    q_stop[0] = 1;
    q_last[0] = 0;
    q_rides[0] = 0;
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        for (int j = head[q_stop[at]]; j >= 0; j = next_[j]) {
            int i = route_of[j];
            int c = company[i];
            if (used[i] || c == q_last[at]) continue;
            used[i] = 1;
            for (int p = from[i]; p < from[i + 1]; p++) {
                int s = stops[p];
                if (s == n) return q_rides[at] + 1;
                if (first[s] < 0) {
                    first[s] = c;
                } else if (!twice[s] && first[s] != c) {
                    twice[s] = 1;
                } else {
                    continue;
                }
                q_stop[tail] = s;
                q_last[tail] = c;
                q_rides[tail] = q_rides[at] + 1;
                tail++;
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* company = (int*)malloc((m + 1) * sizeof(int));
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* stops = (int*)malloc(120001 * sizeof(int));
    from[0] = 0;
    for (int i = 0; i < m; i++) {
        int size;
        if (scanf("%d %d", &company[i], &size) != 2) return 0;
        from[i + 1] = from[i] + size;
        for (int j = from[i]; j < from[i + 1]; j++) scanf("%d", &stops[j]);
    }
    printf("%d\n", min_rides(n, m, company, from, stops));
    return 0;
}
