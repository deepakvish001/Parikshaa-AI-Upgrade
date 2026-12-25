#include <bits/stdc++.h>
using namespace std;

static bitset<2100001> reach;

int narrowestBanner(const vector<int>& len) {
    int total = 0;
    map<int, int> groups;
    for (int x : len) {
        total += x + 1;
        groups[x + 1]++;
    }
    reach.reset();
    reach[0] = 1;
    for (auto [value, count] : groups) {
        for (int size = 1; count > 0; size *= 2) {
            int take = min(size, count);
            if ((long long)take * value <= total / 2) reach |= reach << (take * value);  // viz: pack
            count -= take;
        }
    }
    int a = total / 2;
    while (!reach[a]) a--;
    return total - a - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> len(n);
    for (int& x : len) cin >> x;
    cout << narrowestBanner(len) << '\n';
    return 0;
}
