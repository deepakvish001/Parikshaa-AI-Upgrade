#include <bits/stdc++.h>
using namespace std;

const int MAXP = 1000;

// Fix the middle item j and the last item k; the first item i < j must have
// price need = T - a[j] - a[k]. cnt[p] counts the items before j with price p.
// About n^2 / 2 = 45,000 pairs. Even the plain 3 loops (n^3 / 6 = 4.5 * 10^6) would pass.
long long countHampers(const vector<int>& a, int t) {
    vector<long long> cnt(MAXP + 1, 0);
    long long total = 0;
    int n = a.size();
    for (int j = 0; j < n; j++) {
        for (int k = j + 1; k < n; k++) {
            int need = t - a[j] - a[k];
            if (need >= 0 && need <= MAXP) {
                total += cnt[need];                       // viz: add
            }
        }
        cnt[a[j]]++;                                      // viz: seen
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    long long answer = countHampers(a, t);                // viz: answer
    cout << answer << '\n';
    return 0;
}
