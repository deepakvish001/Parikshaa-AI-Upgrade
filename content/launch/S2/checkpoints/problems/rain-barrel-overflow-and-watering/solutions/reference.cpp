#include <bits/stdc++.h>
using namespace std;

pair<int, int> rainBarrel(int cap, int use, const vector<int>& r) {
    int water = 0, spilled = 0;
    for (int rain : r) {
        water += rain;  // viz: day
        if (water > cap) {
            spilled += water - cap;
            water = cap;
        }
        water = water > use ? water - use : 0;
    }
    return {spilled, water};
}

int main() {
    int n, cap, use;
    cin >> n >> cap >> use;
    vector<int> r(n);
    for (int& x : r) cin >> x;
    auto [spilled, water] = rainBarrel(cap, use, r);
    cout << spilled << ' ' << water << '\n';
    return 0;
}
