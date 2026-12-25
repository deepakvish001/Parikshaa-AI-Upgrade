#include <bits/stdc++.h>
using namespace std;

// h[i] and r[i] are the hostel and roll number of the i-th student. Return the smallest line.
vector<int> bestLine(int n, const vector<int>& h, const vector<int>& r) {
    vector<int> nxt(n, -1), last(n + 1, -1), line;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> fronts;
    for (int i = 0; i < n; i++) {
        if (last[h[i]] >= 0) nxt[last[h[i]]] = i;
        else fronts.push({r[i], i});
        last[h[i]] = i;
    }
    while (!fronts.empty()) {
        auto [roll, i] = fronts.top();
        fronts.pop();
        line.push_back(roll);  // viz: pick
        if (nxt[i] >= 0) fronts.push({r[nxt[i]], nxt[i]});
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), r(n);
    for (int& x : h) cin >> x;
    for (int& x : r) cin >> x;
    for (int x : bestLine(n, h, r)) cout << x << ' ';
    cout << '\n';
    return 0;
}
