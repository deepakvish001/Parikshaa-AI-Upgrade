#include <bits/stdc++.h>
using namespace std;

int bestRun(const vector<int>& days, int f) {
    int plain = days[0], shut = -1000000000, best = days[0];
    for (size_t i = 1; i < days.size(); i++) {
        int x = days[i];
        int stay = shut + x, close = plain - f;
        shut = stay > close ? stay : close;
        plain = plain > 0 ? plain + x : x;
        if (plain > best) best = plain;
        if (shut > best) best = shut;  // viz: day
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, f;
    cin >> n >> f;
    vector<int> days(n);
    for (int& x : days) cin >> x;
    cout << bestRun(days, f) << '\n';
    return 0;
}
