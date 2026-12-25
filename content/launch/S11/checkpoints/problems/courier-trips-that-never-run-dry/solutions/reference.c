#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head_[40005], next_[80010], to_[80010], cost_[80010], size_[40005], up_[40005], order_[40005], gone_[40005];

static int find_centroid(int start) {
    int count = 1;
    order_[0] = start;
    up_[start] = 0;
    for (int i = 0; i < count; i++) {
        int x = order_[i];
        for (int e = head_[x]; e >= 0; e = next_[e])
            if (to_[e] != up_[x] && !gone_[to_[e]]) {
                up_[to_[e]] = x;
                order_[count++] = to_[e];
            }
    }
    for (int i = 0; i < count; i++) size_[order_[i]] = 1;
    for (int i = count - 1; i >= 0; i--) {
        int x = order_[i];
        if (2 * size_[x] >= count) return x;
        size_[up_[x]] += size_[x];
    }
    return start;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static long long meet(long long* have, int h, long long* need, int m) {
    qsort(have, h, sizeof(long long), by_value);
    qsort(need, m, sizeof(long long), by_value);
    long long total = 0;
    int at = 0;
    for (int i = 0; i < h; i++) {
        while (at < m && need[at] <= have[i]) at++;
        total += at;
    }
    return total;
}

/* road i joins u[i] and v[i] with money effect w[i]. Returns the number of possible ordered trips. */
long long count_trips(int n, long long K, const int* u, const int* v, const int* w) {
    static long long all_have[40005], all_need[40005], have[40005], need[40005];
    static long long sum[40005], to_c[40005], from_c[40005];
    static int node[40005], parent[40005], waiting[80010];
    memset(head_, -1, sizeof(head_));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to_[edges] = v[i];
        cost_[edges] = w[i];
        next_[edges] = head_[u[i]];
        head_[u[i]] = edges++;
        to_[edges] = u[i];
        cost_[edges] = w[i];
        next_[edges] = head_[v[i]];
        head_[v[i]] = edges++;
    }
    long long answer = 0;
    int left = 0;
    waiting[left++] = 1;
    while (left > 0) {
        int c = find_centroid(waiting[--left]);
        gone_[c] = 1;
        int all_h = 1, all_m = 1;
        all_have[0] = K;
        all_need[0] = 0;
        for (int e = head_[c]; e >= 0; e = next_[e]) {
            int first = to_[e];
            if (gone_[first]) continue;
            waiting[left++] = first;
            int h = 0, m = 0, top = 1;
            node[0] = first;
            parent[0] = c;
            sum[0] = cost_[e];
            to_c[0] = cost_[e] < 0 ? -(long long)cost_[e] : 0;
            from_c[0] = to_c[0];
            while (top > 0) {
                top--;
                int x = node[top], p = parent[top];
                long long total = sum[top], a = to_c[top], b = from_c[top];
                if (a <= K) have[h++] = K + total;
                need[m++] = b;
                for (int f = head_[x]; f >= 0; f = next_[f]) {
                    int y = to_[f];
                    if (y != p && !gone_[y]) {
                        long long s = total + cost_[f];
                        node[top] = y;
                        parent[top] = x;
                        sum[top] = s;
                        to_c[top] = a - cost_[f] > 0 ? a - cost_[f] : 0;
                        from_c[top] = -s > b ? -s : b;
                        top++;
                    }
                }
            }
            memcpy(all_have + all_h, have, h * sizeof(long long));
            memcpy(all_need + all_m, need, m * sizeof(long long));
            all_h += h;
            all_m += m;
            answer -= meet(have, h, need, m);
        }
        answer += meet(all_have, all_h, all_need, all_m) - 1;
    }
    return answer;
}

int main(void) {
    static int u[40005], v[40005], w[40005];
    int n;
    long long K;
    if (scanf("%d %lld", &n, &K) != 2) return 0;
    for (int i = 0; i < n - 1; i++)
        if (scanf("%d %d %d", &u[i], &v[i], &w[i]) != 3) return 0;
    printf("%lld\n", count_trips(n, K, u, v, w));
    return 0;
}
