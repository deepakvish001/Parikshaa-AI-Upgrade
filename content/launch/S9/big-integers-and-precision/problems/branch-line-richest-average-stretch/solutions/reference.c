#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] and gain[i] for stations i = 1..n (index 0 unused). Write n lengths into answer[0..n-1]. */
void best_stretch(int n, const int* parent, const long long* gain, int* answer) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next_kid = (int*)calloc(n + 1, sizeof(int));
    long long* depth = (long long*)calloc(n + 1, sizeof(long long));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    int* hull = (int*)calloc(n + 2, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* old = (int*)calloc(n + 1, sizeof(int));
    int* before = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(2 * n + 2, sizeof(int));
    for (int v = 2; v <= n; v++) {
        next_kid[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int size = 1, count = 0;
    todo[count++] = 1;
    while (count > 0) {
        int v = todo[--count];
        if (v < 0) {
            hull[place[-v]] = old[-v];
            size = before[-v];
            continue;
        }
        int up = parent[v];
        depth[v] = depth[up] + 1;
        total[v] = total[up] + gain[v];
        int low = 0, high = size - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int a = hull[mid - 1], b = hull[mid];
            if ((__int128)(total[b] - total[a]) * (depth[v] - depth[b]) < (__int128)(total[v] - total[b]) * (depth[b] - depth[a]))
                low = mid;
            else
                high = mid - 1;
        }
        answer[v - 1] = (int)(depth[v] - depth[hull[low]]);
        place[v] = low + 1;
        old[v] = hull[low + 1];
        before[v] = size;
        hull[low + 1] = v;
        size = low + 2;
        todo[count++] = -v;
        for (int k = head[v]; k; k = next_kid[k]) todo[count++] = k;
    }
    free(head);
    free(next_kid);
    free(depth);
    free(total);
    free(hull);
    free(place);
    free(old);
    free(before);
    free(todo);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* gain = (long long*)calloc(n + 1, sizeof(long long));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &gain[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    best_stretch(n, parent, gain, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(gain);
    free(parent);
    free(answer);
    return 0;
}
