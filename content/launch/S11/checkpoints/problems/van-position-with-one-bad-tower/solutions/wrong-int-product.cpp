#include <bits/stdc++.h>
using namespace std;

struct Side {
    long long first = -(1LL << 60), second = -(1LL << 60);
    int who = -1;
    void add(long long value, int i) {
        if (value > first) { second = first; first = value; who = i; }
        else if (value > second) second = value;
    }
    long long without(int i) const { return i == who ? second : first; }
};
// towers[i] = {x, y, r}. Return the number of possible crossings.
long long countSpots(const vector<array<int, 3>>& towers) {
    Side s[4];
    int n = towers.size();
    for (int i = 0; i < n; i++) {
        long long x = towers[i][0], y = towers[i][1], r = towers[i][2];
        s[0].add(x + y - r, i), s[1].add(-x - y - r, i);  // viz: turn
        s[2].add(x - y - r, i), s[3].add(y - x - r, i);
    }
    auto crossings = [&](int skip) -> long long {
        long long a = s[0].without(skip), b = -s[1].without(skip);
        long long c = s[2].without(skip), d = -s[3].without(skip);
        if (a > b || c > d) return 0;
        int eu = (b >> 1) - ((a - 1) >> 1);
        int ev = (d >> 1) - ((c - 1) >> 1);
        int ou = b - a + 1 - eu, ov = d - c + 1 - ev;
        return eu * ev + ou * ov;
    };
    long long everyone = crossings(-1), total = everyone;
    for (int i = 0; i < n; i++) {
        total += crossings(i) - everyone;  // viz: skip
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> towers(n);
    for (auto& t : towers) cin >> t[0] >> t[1] >> t[2];
    cout << countSpots(towers) << '\n';
    return 0;
}
