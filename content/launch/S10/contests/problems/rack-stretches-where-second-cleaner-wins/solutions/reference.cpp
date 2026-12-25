#include <bits/stdc++.h>
using namespace std;

// files[i] and limits[i] describe rack i. Return the number of stretches.
long long patientWins(const vector<int>& files, const vector<int>& limits) {
    map<int, int> seen;
    seen[0] = 1;
    int acc = 0;
    long long total = 0;
    for (size_t i = 0; i < files.size(); i++) {
        acc ^= files[i] % (limits[i] + 1);
        total += seen[acc];
        seen[acc]++;  // viz: rack
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> files(n), limits(n);
    for (int& x : files) cin >> x;
    for (int& x : limits) cin >> x;
    cout << patientWins(files, limits) << '\n';
    return 0;
}
