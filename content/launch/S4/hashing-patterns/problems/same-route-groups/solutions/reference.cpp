#include <bits/stdc++.h>
using namespace std;

// The signature of a list of stops: the distinct stops in increasing order, each followed by a
// space. Equal sets give equal strings, and the space keeps {1, 23} apart from {123}.
string signature(vector<int>& stops) {
    sort(stops.begin(), stops.end());
    stops.erase(unique(stops.begin(), stops.end()), stops.end());
    string key;
    for (int s : stops) {
        key += to_string(s);
        key += ' ';
    }
    return key;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> groups;   // signature -> number of commuters
    groups.reserve(2 * n);
    int best = 0;
    for (int t = 0; t < n; t++) {
        int k;
        cin >> k;
        vector<int> stops(k);
        for (int& s : stops) cin >> s;
        string key = signature(stops);   // viz: key
        int c = ++groups[key];
        best = max(best, c);   // viz: add
    }
    cout << groups.size() << ' ' << best << '\n';
    return 0;
}
