#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> urnReport(int c, int s, const vector<int>& add, const vector<int>& ask) {
    long long level = s;
    int spilled = 0, missed = 0;
    for (size_t i = 0; i < add.size(); i++) {
        level += add[i];  // viz: pour
        if (level > c) {
            spilled += level - c;
            level = c;
        }
        level -= ask[i];  // viz: ask
        if (level < 0) {
            missed -= level;
            level = 0;
        }
    }
    return {spilled, missed};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c, s;
    cin >> n >> c >> s;
    vector<int> add(n), ask(n);
    for (int& x : add) cin >> x;
    for (int& x : ask) cin >> x;
    auto [spilled, missed] = urnReport(c, s, add, ask);
    cout << spilled << ' ' << missed << '\n';
    return 0;
}
