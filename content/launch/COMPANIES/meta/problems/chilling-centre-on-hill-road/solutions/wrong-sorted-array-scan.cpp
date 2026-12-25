#include <bits/stdc++.h>
using namespace std;

// Keep a sorted array; after every farm walk to the point and add the cost farm by farm.
pair<vector<long long>, long long> centreReport(long long a, long long b, const vector<pair<long long, long long>>& farms) {
    vector<pair<long long, long long>> sorted;
    vector<long long> result;
    long long total = 0, cans = 0;
    for (auto& farm : farms) {
        sorted.insert(upper_bound(sorted.begin(), sorted.end(), farm), farm);
        cans += farm.second;
        long long below = 0, p = 0;
        for (auto& f : sorted) {
            below += f.second;
            p = f.first;
            if ((a + b) * below >= b * cans) break;
        }
        for (auto& f : sorted) total += f.second * (f.first < p ? a * (p - f.first) : b * (f.first - p));
        result.push_back(p);
    }
    return {result, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    long long a, b;
    cin >> q >> a >> b;
    vector<pair<long long, long long>> farms(q);
    for (auto& f : farms) cin >> f.first >> f.second;
    auto report = centreReport(a, b, farms);
    for (long long p : report.first) cout << p << '\n';
    cout << report.second << '\n';
    return 0;
}
