#include <bits/stdc++.h>
using namespace std;

// thalis[i] holds the dish counts of type i. Return the number of plates modulo 1000000007.
long long countPlates(const vector<vector<int>>& thalis) {
    const long long mod = 1000000007LL;
    long long total = 0;
    for (const auto& sections : thalis) {
        long long plates = 1;
        for (int c : sections) {
            plates = plates * c;  // viz: pick
        }
        total = (long long)(((unsigned long long)total + (unsigned long long)plates) % mod);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<int>> thalis(k);
    for (auto& sections : thalis) {
        int m;
        cin >> m;
        sections.resize(m);
        for (int& c : sections) cin >> c;
    }
    cout << countPlates(thalis) << '\n';
    return 0;
}
