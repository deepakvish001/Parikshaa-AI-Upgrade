#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void sent_back(int k, const int* c, int g, const int (*groups)[2], int q, const int* masks, const long long* extra, long long* result) {
    int full = 1 << k;
    long long* shortage = (long long*)calloc(full, sizeof(long long));
    long long* room = (long long*)calloc(full, sizeof(long long));
    for (int i = 0; i < g; i++) shortage[groups[i][0]] += groups[i][1];
    for (int j = 0; j < k; j++)
        for (int s = 0; s < full; s++)
            if (s >> j & 1) shortage[s] += shortage[s ^ (1 << j)];
    for (int s = 1; s < full; s++) room[s] = room[s & (s - 1)] + c[__builtin_ctz(s)];
    for (int s = 0; s < full; s++) shortage[s] -= room[s];
    for (int j = 0; j < k; j++)
        for (int s = 0; s < full; s++)
            if (!(s >> j & 1) && shortage[s | (1 << j)] > shortage[s]) shortage[s] = shortage[s | (1 << j)];
    for (int i = 0; i < q; i++) {
        long long with = shortage[masks[i]] + extra[i];
        result[i] = with > shortage[0] ? with : shortage[0];
    }
    free(shortage);
    free(room);
}

static int rooms[20], all_groups[20005][2], masks[20005];
static long long extra[20005], answers[20005];

int main(void) {
    int k, g, q;
    if (scanf("%d %d %d", &k, &g, &q) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &rooms[i]);
    for (int i = 0; i < g; i++) scanf("%d %d", &all_groups[i][0], &all_groups[i][1]);
    for (int i = 0; i < q; i++) scanf("%d %lld", &masks[i], &extra[i]);
    sent_back(k, rooms, g, (const int (*)[2])all_groups, q, masks, extra, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
