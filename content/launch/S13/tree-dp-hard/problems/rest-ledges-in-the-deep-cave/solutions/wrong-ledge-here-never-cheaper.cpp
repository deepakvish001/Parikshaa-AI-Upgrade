#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n and cost[i] for i = 1..n. Return the least cost.
long long leastLedges(int n, int k, const vector<int>& up, const vector<long long>& cost) {
    vector<int> sz(n + 1, 1), deep(n + 1, 0), big(n + 1, 0), pos(n + 1, 0), room(n + 1, 0), at(n);
    sz[0] = 0;
    for (int v = n; v > 1; v--) {
        int p = up[v];
        sz[p] += sz[v];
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
            room[p] += sz[v];
        }
        room[v] = pos[v] + 1 + sz[big[v]];
        at[pos[v]] = v;
    }
    // gap[x + d]: the difference d of the chamber at place x. after: the next place with a gap.
    vector<long long> gap(n, 0), total(n, 0);
    vector<int> after(n, n), first(n, n);
    long long answer = 0;
    for (int x = n - 1; x >= 0; x--) {
        int v = at[x], head = n;
        long long have = 0;
        if (big[v]) {
            have = total[x + 1];
            head = first[x + 1];
        }
        for (int y = x + 1 + sz[big[v]]; y < x + sz[v]; y += sz[at[y]]) {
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
        long long extra = min(0LL, have - cost[v]);
        while (extra > 0) {
            long long cut = min(extra, gap[head]);
            gap[head] -= cut;
            extra -= cut;
            if (gap[head] == 0) head = after[head];
        }
        if (extra < 0) {
            gap[x] = -extra;
            after[x] = head;
            head = x;
        }
        total[x] = max(have, cost[v]);
        if (k - 1 <= deep[v]) {
            int old = x + k - 1;
            answer += gap[old];
            total[x] -= gap[old];
            gap[old] = 0;
        }
        first[x] = head;  // viz: done
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> cost(n + 1);
    vector<int> up(n + 1);
    for (int i = 1; i <= n; i++) cin >> cost[i];
    for (int i = 2; i <= n; i++) cin >> up[i];
    cout << leastLedges(n, k, up, cost) << '\n';
    return 0;
}
