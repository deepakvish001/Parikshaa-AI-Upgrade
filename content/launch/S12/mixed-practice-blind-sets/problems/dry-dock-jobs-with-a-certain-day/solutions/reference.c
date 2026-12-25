#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Rule i: job from[i] before job to[i]. Fill found; return how many, or -1 if there is no order. */
int certain_jobs(int n, int m, const int* from, const int* to, int* found) {
    static int head[50005], nx[50005], waiting[50005], order[50005], place[50005];
    static int last[50005], first[50005], low[50005];
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nx[i] = head[from[i]];
        head[from[i]] = i;
        waiting[to[i]]++;
    }
    int size = 0;
    for (int job = 1; job <= n; job++)
        if (!waiting[job]) order[size++] = job;
    for (int i = 0; i < size; i++)
        for (int e = head[order[i]]; e >= 0; e = nx[e])
            if (--waiting[to[e]] == 0) order[size++] = to[e];
    if (size < n) return -1;
    for (int i = 0; i < n; i++) {
        place[order[i]] = i;
        last[i] = -1;
        first[i] = n;
    }
    for (int e = 0; e < m; e++) {
        int i = place[from[e]], j = place[to[e]];
        if (i > last[j]) last[j] = i;
        if (j < first[i]) first[i] = j;
    }
    low[n] = n;
    for (int i = n - 1; i >= 0; i--) low[i] = last[i] < low[i + 1] ? last[i] : low[i + 1];
    int reach = -1, count = 0;
    for (int i = 0; i < n; i++) {
        if (reach <= i && low[i + 1] >= i) found[count++] = order[i];
        if (first[i] > reach) reach = first[i];
    }
    return count;
}

int main(void) {
    static int from[50005], to[50005], found[50005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    int count = certain_jobs(n, m, from, to, found);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", found[i], i + 1 < count ? ' ' : '\n');
    return 0;
}
