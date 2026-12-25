#include <bits/stdc++.h>
using namespace std;

// beep and opened are strings of 0 and 1. Return {fewest, most}, or {-1, -1} if nothing fits.
pair<int, int> metalRange(int n, int r, const string& beep, const string& opened) {
    vector<int> silent(n + 1, 0), last(n, -1);
    for (int i = 0; i < n; i++) silent[i + 1] = silent[i] + (beep[i] == '0');
    int most = 0, at = -1;
    for (int i = 0; i < n; i++) {
        if (opened[i] == '0' && silent[std::min(n, i + r + 1)] == silent[std::max(0, i - r)]) {
            at = i;
            most++;
        }
        last[i] = at;
    }
    int fewest = 0, chosen = -1000000000;
    for (int i = 0; i < n; i++) {
        if (beep[i] == '1' && chosen < i - r) {
            chosen = last[std::min(n - 1, i + r)];  // viz: pick
            if (chosen < 0 || chosen < i - r) return {-1, -1};
            fewest++;  // viz: count
        }
    }
    return {fewest, most};
}

int main() {
    int n, r;
    string beep, opened;
    cin >> n >> r >> beep >> opened;
    auto [fewest, most] = metalRange(n, r, beep, opened);
    if (fewest < 0) cout << -1 << '\n';
    else cout << fewest << ' ' << most << '\n';
    return 0;
}
