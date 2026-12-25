#include <bits/stdc++.h>
using namespace std;

long long bestFees(vector<array<int, 3>> shows, int g) {
    sort(shows.begin(), shows.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[1] < b[1]; });
    int n = shows.size();
    vector<int> ends(n);
    for (int i = 0; i < n; i++) ends[i] = shows[i][1];
    vector<long long> best(n + 1, 0);
    for (int i = 0; i < n; i++) {
        int fits = upper_bound(ends.begin(), ends.begin() + i, shows[i][0] - g) - ends.begin();
        best[i + 1] = max(best[i], best[fits] + shows[i][2]);  // viz: show
    }
    return best[n];
}

int main() {
    int n, g;
    cin >> n >> g;
    vector<array<int, 3>> shows(n);
    for (auto& s : shows) cin >> s[0] >> s[1] >> s[2];
    cout << bestFees(shows, g) << '\n';
    return 0;
}
