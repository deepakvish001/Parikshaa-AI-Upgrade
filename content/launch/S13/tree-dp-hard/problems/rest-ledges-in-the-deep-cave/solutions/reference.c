#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n and cost[i] for i = 1..n. Return the least cost. */
long long least_ledges(int n, int k, const int* up, const long long* cost) {
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* deep = (int*)calloc(n + 1, sizeof(int));
    int* big = (int*)calloc(n + 1, sizeof(int));
    int* pos = (int*)calloc(n + 1, sizeof(int));
    int* room = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)calloc(n + 1, sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int)); /* the next place with a gap */
    int* first = (int*)calloc(n + 1, sizeof(int));
    long long* gap = (long long*)calloc(n + 1, sizeof(long long)); /* gap[x + d]: difference d of the chamber at place x */
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = up[v];
        size[p] += size[v];
        if (big[p] == 0 || deep[v] + 1 > deep[p]) {
            deep[p] = deep[v] + 1;
            big[p] = v;
        }
    }
    for (int v = 1; v <= n; v++) {
        int p = up[v];
        if (v > 1 && big[p] == v) {
            pos[v] = pos[p] + 1;
        } else if (v > 1) {
            pos[v] = room[p];
            room[p] += size[v];
        }
        room[v] = pos[v] + 1 + size[big[v]];
        at[pos[v]] = v;
    }
    long long answer = 0;
    for (int x = n - 1; x >= 0; x--) {
        int v = at[x], head = n;
        long long have = 0;
        if (big[v]) {
            have = total[x + 1];
            head = first[x + 1];
        }
        for (int y = x + 1 + size[big[v]]; y < x + size[v]; y += size[at[y]]) {
            int d = deep[at[y]];
            while (head <= x + 1 + d) head = after[head];
            for (int j = d; j >= 0; j--) {
                gap[x + 1 + j] += gap[y + j];
                if (gap[x + 1 + j]) {
                    after[x + 1 + j] = head;
                    head = x + 1 + j;
                }
            }
            have += total[y];
        }
        long long extra = have - cost[v];
        while (extra > 0) {
            long long cut = extra < gap[head] ? extra : gap[head];
            gap[head] -= cut;
            extra -= cut;
            if (gap[head] == 0) head = after[head];
        }
        if (extra < 0) {
            gap[x] = -extra;
            after[x] = head;
            head = x;
        }
        total[x] = cost[v];
        if (k - 1 <= deep[v]) {
            int old = x + k - 1;
            answer += gap[old];
            total[x] -= gap[old];
            gap[old] = 0;
        }
        first[x] = head;
    }
    free(size);
    free(deep);
    free(big);
    free(pos);
    free(room);
    free(at);
    free(after);
    free(first);
    free(gap);
    free(total);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &cost[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    printf("%lld\n", least_ledges(n, k, up, cost));
    free(cost);
    free(up);
    return 0;
}
