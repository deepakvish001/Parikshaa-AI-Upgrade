#include <bits/stdc++.h>
using namespace std;

// colours[i] is the colour of room i + 1; rules holds {u, v}.
long long cheapestShifts(const string& colours, const vector<pair<int, int>>& rules, long long a, long long b) {
    int n = colours.size();
    vector<vector<int>> after(n);
    vector<int> need(n, 0), kind(n);
    for (auto [u, v] : rules) {
        after[u - 1].push_back(v - 1);
        need[v - 1]++;
    }
    for (int i = 0; i < n; i++) kind[i] = colours[i] == 'R' ? 0 : 1;
    long long price[2] = {a, b}, best = LLONG_MAX;
    for (int first = (a <= b ? 0 : 1), tried = 0; tried < 1; tried++) {
        vector<int> waiting = need, ready[2];
        for (int i = 0; i < n; i++)
            if (waiting[i] == 0) ready[kind[i]].push_back(i);
        int colour = first, done = 0;
        long long cost = 0;
        while (done < n) {
            vector<int>& stack = ready[colour];
            if (!stack.empty()) cost += price[colour];  // viz: shift
            while (!stack.empty()) {
                int room = stack.back();
                stack.pop_back();
                done++;
                for (int v : after[room])
                    if (--waiting[v] == 0) ready[kind[v]].push_back(v);
            }
            colour = 1 - colour;
        }
        if (cost < best) best = cost;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long a, b;
    string colours;
    cin >> n >> m >> a >> b >> colours;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    cout << cheapestShifts(colours, rules, a, b) << '\n';
    return 0;
}
