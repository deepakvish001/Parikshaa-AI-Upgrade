#include <bits/stdc++.h>
using namespace std;

// places holds {x, y}. Return the three counts.
vector<int> sortPlaces(long long d, const vector<pair<long long, long long>>& places) {
    vector<int> groups(3, 0);
    for (auto [x, y] : places) {
        long long walk = llabs(x) + llabs(y);
        long long square = x * x + y * y;
        int group = walk <= d ? 0 : square <= d * d ? 1 : 2;
        groups[group]++;  // viz: place
    }
    return groups;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<pair<long long, long long>> places(n);
    for (auto& p : places) cin >> p.first >> p.second;
    vector<int> g = sortPlaces(d, places);
    cout << g[0] << ' ' << g[1] << ' ' << g[2] << '\n';
    return 0;
}
