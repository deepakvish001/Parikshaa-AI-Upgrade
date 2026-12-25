#include <bits/stdc++.h>
using namespace std;

// s[i] is '+' or '-'. Return p (1-based new places) with exactly S steps, or an empty vector if none.
vector<int> carryTiles(const string& s, long long S) {
    int n = s.size();
    if (s[0] != '+' || s[n - 1] != '-' || S % 2 != 0) return {};
    long long half = (int)(S / 2), lowSum = 0, highSum = 0;
    vector<int> low(n), high(n), above(n + 1, 0), f(n);
    int plus = 0, minus = 0;
    for (char ch : s) minus += ch == '-';
    for (int t = 0; t < n; t++) {
        low[t] = s[t] == '+' || (t + 1 < n && s[t + 1] == '-');
        if (s[t] == '+') plus++;
        else minus--;
        high[t] = std::min(plus, minus);
        lowSum += low[t];
        highSum += high[t];
        if (high[t] > 0) above[high[t] - 1]++;
    }
    if (half < lowSum || half > highSum) return {};
    for (int v = n - 1; v >= 0; v--) above[v] += above[v + 1];
    long long total = lowSum, size = 0;
    int level = 0;
    for (int t = 0; t < n; t++) size += high[t] > 0 && low[t] == 0;
    while (total + size <= half && (level == 0 || size > 0)) {
        total += size;
        level++;
        size = above[level];
    }
    vector<char> isFree(n, 0);
    for (int t = 0; t < n; t++) {
        f[t] = std::max(low[t], std::min(high[t], level));
        isFree[t] = high[t] > level && f[t] == level;
    }
    vector<int> wait(n, 0), ready;
    for (int t = 0; t < n; t++) {
        if (!isFree[t]) continue;
        wait[t] = (s[t] == '-' && t > 0 && isFree[t - 1]) + (t + 1 < n && s[t + 1] == '+' && isFree[t + 1]);
        if (wait[t] == 0) ready.push_back(t);
    }
    for (long long extra = half - total; extra > 0; extra--) {
        int t = ready.back();
        ready.pop_back();
        f[t]++;
        if (t + 1 < n && s[t + 1] == '-' && isFree[t + 1] && --wait[t + 1] == 0) ready.push_back(t + 1);
        if (t > 0 && s[t] == '+' && isFree[t - 1] && --wait[t - 1] == 0) ready.push_back(t - 1);
    }
    vector<int> p(n, 0), openTiles, openPlaces;
    int before = 0;
    for (int t = 0; t < n; t++) {
        int step = f[t] - before;  // viz: place
        if (s[t] == '+') {
            if (step == 0) {
                p[openTiles.back()] = t + 1;
                openTiles.pop_back();
            } else {
                openPlaces.push_back(t + 1);
            }
            openTiles.push_back(t);
        } else {
            p[t] = openPlaces.back();
            openPlaces.pop_back();
            if (step < 0) {
                p[openTiles.back()] = t + 1;
                openTiles.pop_back();
            } else {
                openPlaces.push_back(t + 1);
            }
        }
        before = f[t];
    }
    return p;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        long long S;
        cin >> s >> S;
        vector<int> p = carryTiles(s, S);
        if (p.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (size_t i = 0; i < p.size(); i++) cout << (i ? " " : "") << p[i];
        cout << '\n';
    }
    return 0;
}
