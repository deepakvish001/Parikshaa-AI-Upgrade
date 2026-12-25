#include <bits/stdc++.h>
using namespace std;

// a holds the cups in the order they are put. Return the tower, bottom first.
vector<int> cupsLeft(const vector<int>& a) {
    vector<pair<int, int>> runs;
    for (int v : a) {
        if (!runs.empty() && runs.back().first == v) runs.back().second++;  // viz: grow
        else runs.push_back({v, 1});  // viz: new
        if (runs.back().second == v) runs.pop_back();  // viz: clear
    }
    vector<int> tower;
    for (auto& r : runs)
        for (int i = 0; i < r.second; i++) tower.push_back(r.first);
    return tower;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> tower = cupsLeft(a);
    cout << tower.size() << '\n';
    for (size_t i = 0; i < tower.size(); i++) cout << (i ? " " : "") << tower[i];
    if (!tower.empty()) cout << '\n';
    return 0;
}
