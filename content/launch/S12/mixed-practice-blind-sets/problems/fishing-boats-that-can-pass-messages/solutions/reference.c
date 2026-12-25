#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int group_[40005], members[40005], all_[40005], tree_[1 << 18];

static int find_group(int a) {
    while (group_[a] != a) a = group_[a] = group_[group_[a]];
    return a;
}

static int by_int(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

static int by_boat(const void* p, const void* q) {
    const int* a = (const int*)p;
    const int* b = (const int*)q;
    if (a[0] != b[0]) return a[0] < b[0] ? -1 : 1;
    return (a[1] > b[1]) - (a[1] < b[1]);
}

static int first_at_least(int len, long long value) {
    int lo = 0, hi = len;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (all_[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* boats[i] = {x, y}. Writes the number of groups and returns the size of the biggest. */
int radio_groups(int X, int Y, int n, int boats[][2], int* group_count) {
    qsort(boats, n, sizeof(boats[0]), by_boat);
    int len = 0;
    for (int i = 0; i < n; i++) all_[i] = boats[i][1];
    qsort(all_, n, sizeof(int), by_int);
    for (int i = 0; i < n; i++)
        if (len == 0 || all_[len - 1] != all_[i]) all_[len++] = all_[i];
    int size = 1;
    while (size < len) size *= 2;
    for (int i = 0; i < 2 * size; i++) tree_[i] = -1;
    for (int i = 0; i < n; i++) {
        group_[i] = i;
        members[i] = 1;
    }
    int groups = n, biggest = 1;
    for (int i = 0; i < n; i++) {
        int x = boats[i][0], y = boats[i][1];
        int mid = first_at_least(len, y);
        int range[2][2] = {{mid, first_at_least(len, (long long)y + Y + 1)}, {first_at_least(len, (long long)y - Y), mid + 1}};
        for (int s = 0; s < 2; s++) {
            int best = -1;
            for (int lo = range[s][0] + size, hi = range[s][1] + size; lo < hi; lo >>= 1, hi >>= 1) {
                if (lo & 1) {
                    if (tree_[lo] > best) best = tree_[lo];
                    lo++;
                }
                if (hi & 1) {
                    --hi;
                    if (tree_[hi] > best) best = tree_[hi];
                }
            }
            if (best >= 0 && x - boats[best][0] <= X) {
                int a = find_group(i), b = find_group(best);
                if (a != b) {
                    group_[a] = b;
                    members[b] += members[a];
                    if (members[b] > biggest) biggest = members[b];
                    groups--;
                }
            }
        }
        for (int node = size + mid; node; node >>= 1) tree_[node] = i;
    }
    *group_count = groups;
    return biggest;
}

int main(void) {
    static int boats[40005][2];
    int n, X, Y;
    if (scanf("%d %d %d", &n, &X, &Y) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &boats[i][0], &boats[i][1]);
    int groups;
    int biggest = radio_groups(X, Y, n, boats, &groups);
    printf("%d %d\n", groups, biggest);
    return 0;
}
