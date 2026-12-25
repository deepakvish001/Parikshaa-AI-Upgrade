#include <bits/stdc++.h>
using namespace std;

// Rod j joins u[j] and v[j]. Pans are 1..n, d[0] belongs to pan 1.
// Return {work, x1, ..., xn}, or {-1}.
vector<long long> fixPans(int n, const vector<int>& d, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> rods(n + 1);
    for (int j = 0; j < n; j++) {
        rods[u[j]].push_back(j);
        rods[v[j]].push_back(j);
    }
    vector<long long> need(n + 1, 0), x(n, 0);
    vector<int> degree(n + 1, 0), stack;
    vector<char> used(n, 0);
    for (int i = 1; i <= n; i++) {
        need[i] = d[i - 1];
        degree[i] = rods[i].size();
        if (degree[i] == 1) stack.push_back(i);
    }
    while (!stack.empty()) {
        int pan = stack.back();
        stack.pop_back();
        for (int j : rods[pan]) {
            if (used[j]) continue;
            used[j] = 1;
            int other = u[j] + v[j] - pan;
            x[j] = need[pan];  // viz: leaf
            need[other] -= need[pan];
            degree[pan] = 0;
            if (--degree[other] == 1) stack.push_back(other);
        }
    }
    int pan = 1;
    while (degree[pan] < 2) pan++;
    vector<int> cycle, order;
    while (pan) {
        int nxt = 0;
        for (int j : rods[pan]) {
            if (used[j]) continue;
            used[j] = 1;
            cycle.push_back(pan);
            order.push_back(j);
            nxt = u[j] + v[j] - pan;
            break;
        }
        pan = nxt;
    }
    int size = order.size();
    vector<long long> base(size, 0);
    for (int i = 1; i < size; i++) base[i] = need[cycle[i]] - base[i - 1];
    long long t;
    if (size % 2 == 1) {
        long long twice = need[cycle[0]] - base[size - 1];
        if (twice % 2 != 0) return {-1};
        t = twice / 2;
    } else {
        if (base[size - 1] != need[cycle[0]]) return {-1};
        vector<long long> wish(size);
        for (int i = 0; i < size; i++) wish[i] = i % 2 == 0 ? -base[i] : base[i];
        sort(wish.begin(), wish.end());
        t = wish[size / 2];
    }
    for (int i = 0; i < size; i++) x[order[i]] = i % 2 == 0 ? base[i] + t : base[i] - t;  // viz: ring
    long long work = 0;
    for (long long value : x) work += llabs(value);
    vector<long long> answer{work};
    answer.insert(answer.end(), x.begin(), x.end());
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), u(n), v(n);
    for (auto& value : d) cin >> value;
    for (int j = 0; j < n; j++) cin >> u[j] >> v[j];
    vector<long long> answer = fixPans(n, d, u, v);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
