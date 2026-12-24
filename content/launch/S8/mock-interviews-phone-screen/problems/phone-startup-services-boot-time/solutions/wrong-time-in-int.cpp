#include <bits/stdc++.h>
using namespace std;

// t[1..n] are start times in ms; rule i says before[i] finishes before after[i] begins.
pair<long long, int> bootTime(int n, const vector<int>& t, const vector<int>& before, const vector<int>& after) {
    vector<vector<int>> follows(n + 1);
    vector<int> waits(n + 1, 0), ready;
    for (size_t i = 0; i < before.size(); i++) {
        follows[before[i]].push_back(after[i]);
        waits[after[i]]++;
    }
    vector<long long> begin(n + 1, 0);
    for (int s = 1; s <= n; s++)
        if (waits[s] == 0) ready.push_back(s);
    long long last = 0;
    for (size_t head = 0; head < ready.size(); head++) {
        int s = ready[head];
        long long finish = (int)(begin[s] + t[s]);
        last = std::max(last, finish);  // viz: done
        for (int b : follows[s]) {
            begin[b] = std::max(begin[b], finish);
            if (--waits[b] == 0) ready.push_back(b);
        }
    }
    if ((int)ready.size() < n) return {-1, n - (int)ready.size()};
    return {last, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> t(n + 1, 0), before(m), after(m);
    for (int s = 1; s <= n; s++) cin >> t[s];
    for (int i = 0; i < m; i++) cin >> before[i] >> after[i];
    auto [time, stuck] = bootTime(n, t, before, after);
    cout << time << ' ' << stuck << '\n';
    return 0;
}
