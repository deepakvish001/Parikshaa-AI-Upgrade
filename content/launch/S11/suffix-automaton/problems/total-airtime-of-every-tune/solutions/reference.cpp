#include <bits/stdc++.h>
using namespace std;

long long totalAirtime(const string& s) {
    int n = s.size(), cap = 2 * n + 2, total = 1, last = 0;
    vector<array<int, 26>> nx(cap);
    for (auto& row : nx) row.fill(0);
    vector<int> link(cap, -1), len(cap, 0);
    vector<set<int>> ends(cap);
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = total++, p = last;
        len[cur] = i + 1;
        ends[cur].insert(i);
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = link[p]; }
        if (p < 0) link[cur] = 0;
        else {
            int q = nx[p][c];
            if (len[q] == len[p] + 1) link[cur] = q;
            else {
                int clone = total++;
                nx[clone] = nx[q];
                link[clone] = link[q];
                len[clone] = len[p] + 1;
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = clone; p = link[p]; }
                link[q] = link[cur] = clone;
            }
        }
        last = cur;
    }
    auto part = [](long long gap, long long low, long long high) {
        long long mid = std::min(std::max(gap, low), high);
        return (mid * (mid + 1) - low * (low + 1)) / 2 + gap * (high - mid);
    };
    vector<int> order(total - 1), born(n, 0);
    for (int v = 1; v < total; v++) order[v - 1] = v;
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return len[a] > len[b]; });
    long long sum = 0;
    for (int v : order) {
        int p = link[v];
        long long high = len[p];
        sum += ((long long)len[v] * (len[v] + 1) - high * (high + 1)) / 2;
        set<int>& big = ends[p];
        set<int>& small = ends[v];
        if (big.size() < small.size()) big.swap(small);
        int before = -1;
        for (int x : small) {
            if (before >= 0) sum += part(x - before, high, born[before]);
            before = x;
        }
        for (int x : small) {
            auto it = big.lower_bound(x);
            bool right = it != big.end();
            if (it != big.begin()) {
                int a = *prev(it);
                if (right) sum += part(*it - a, high, born[a]);
                born[a] = high;
            }
            if (right) born[x] = high;
            big.insert(it, x);
        }
        small.clear();  // viz: join
    }
    int before = -1;
    for (int x : ends[0]) {
        if (before >= 0) sum += part(x - before, 0, born[before]);
        before = x;
    }
    return sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << totalAirtime(s) << '\n';
    return 0;
}
