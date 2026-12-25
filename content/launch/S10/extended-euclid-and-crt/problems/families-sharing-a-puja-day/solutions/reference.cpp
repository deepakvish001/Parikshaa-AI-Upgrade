#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs that share at least one day.
long long clashingPairs(int n, const vector<int>& period, const vector<int>& start) {
    const int P = 500;
    vector<vector<long long>> count(P + 1);
    for (int i = 0; i < n; i++) {
        if (count[period[i]].empty()) count[period[i]].assign(period[i], 0);
        count[period[i]][start[i]]++;
    }
    vector<vector<vector<long long>>> by(P + 1, vector<vector<long long>>(P + 1));
    vector<int> used;
    long long total = 0;
    for (int p = 1; p <= P; p++) {
        if (count[p].empty()) continue;
        used.push_back(p);
        for (long long c : count[p]) total += c * (c - 1) / 2;  // viz: same
        for (int g = 1; g <= p; g++) {
            if (p % g) continue;
            by[p][g].assign(g, 0);
            for (int s = 0; s < p; s++) by[p][g][s % g] += count[p][s];
        }
    }
    for (size_t i = 0; i < used.size(); i++) {
        for (size_t j = i + 1; j < used.size(); j++) {
            int p = used[i], q = used[j], g = std::gcd(p, q);
            for (int r = 0; r < g; r++) total += by[p][g][r] * by[q][g][r];  // viz: cross
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> period(n), start(n);
    for (int i = 0; i < n; i++) cin >> period[i] >> start[i];
    long long answer = clashingPairs(n, period, start);  // viz: done
    cout << answer << '\n';
    return 0;
}
