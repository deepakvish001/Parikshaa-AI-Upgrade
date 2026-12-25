#include <bits/stdc++.h>
using namespace std;

long long solve(const vector<int>& d) {
    int n = d.size();
    long long best = 0;
    for (int l = 0; l < n; l++) {
        long long first = d[l], second = 4000000000LL;
        for (int r = l + 1; r < n; r++) {
            if (d[r] < first) { second = first; first = d[r]; }
            else if (d[r] < second) second = d[r];
            best = std::max(best, second * (r - l + 1));
        }
    }
    return best;
}
int main() {
    int n;
    cin >> n;
    vector<int> d(n);
    for (int& v : d) cin >> v;
    cout << solve(d) << '\n';
}
