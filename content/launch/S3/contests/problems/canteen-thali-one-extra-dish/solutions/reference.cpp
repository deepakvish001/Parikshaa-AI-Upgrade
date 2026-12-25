#include <bits/stdc++.h>
using namespace std;

long long extraDishPairs(int n, int k, const vector<string>& slips) {
    unordered_map<string, int> seen;
    for (const string& slip : slips) seen[slip]++;
    long long total = 0;
    for (const string& slip : slips) {
        for (int i = 0; i < k; i++) {
            if (slip[i] == '.') continue;
            string smaller = slip;
            smaller[i] = '.';
            auto it = seen.find(smaller);
            if (it != seen.end()) total += it->second;  // viz: look
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<string> slips(n);
    for (auto& slip : slips) cin >> slip;
    cout << extraDishPairs(n, k, slips) << '\n';
    return 0;
}
