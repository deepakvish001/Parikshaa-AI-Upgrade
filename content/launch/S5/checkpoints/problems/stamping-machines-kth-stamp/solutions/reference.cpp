#include <bits/stdc++.h>
using namespace std;

// m[i] is {a, d, g} of machine i + 1. Return {second, machine}.
pair<long long, int> kthStamp(int k, const vector<array<int, 3>>& m) {
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    int n = m.size();
    vector<long long> wait(n);
    for (int i = 0; i < n; i++) {
        heap.push({m[i][0], i + 1});
        wait[i] = m[i][1];
    }
    long long time = 0;
    int who = 0;
    for (int step = 0; step < k; step++) {
        time = heap.top().first;
        who = heap.top().second;
        heap.pop();
        heap.push({time + wait[who - 1], who});  // viz: stamp
        wait[who - 1] += m[who - 1][2];
    }
    return {time, who};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<array<int, 3>> m(n);
    for (auto& x : m) cin >> x[0] >> x[1] >> x[2];
    auto [time, who] = kthStamp(k, m);
    cout << time << ' ' << who << '\n';
    return 0;
}
