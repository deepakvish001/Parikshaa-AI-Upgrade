#include <bits/stdc++.h>
using namespace std;

// Return the fewest taps for each friend, in input order.
vector<int> fewestTaps(int n, const vector<string>& names, const vector<int>& calls) {
    vector<int> order(n), taps(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) {
        return calls[x] != calls[y] ? calls[x] > calls[y] : names[x] < names[y];
    });
    unordered_map<string, int> seen;
    for (int i : order) {
        int best = names[i].size() + 1;
        for (int length = 1; length <= (int)names[i].size(); length++) {
            int place = ++seen[names[i].substr(0, length)];
            if (place <= 3) best = min(best, length + place);
        }
        taps[i] = best;  // viz: friend
    }
    return taps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    vector<int> calls(n);
    for (int i = 0; i < n; i++) cin >> names[i] >> calls[i];
    for (int taps : fewestTaps(n, names, calls)) cout << taps << ' ';
    cout << '\n';
    return 0;
}
