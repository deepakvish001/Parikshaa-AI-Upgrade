#include <bits/stdc++.h>
using namespace std;

// days[d][i] is '1' if note i was yes on day d. Return the number of independent pairs.
int countFreePairs(int n, int m, const vector<string>& days) {
    vector<long long> cnt(m, 0);
    for (const string& day : days)
        for (int i = 0; i < m; i++) cnt[i] += day[i] == '1';
    int pairs = 0;
    for (int i = 0; i < m; i++) {
        for (int j = i + 1; j < m; j++) {
            long long both = 0;
            for (const string& day : days) both += day[i] == '1' && day[j] == '1';
            if (both == cnt[i] * cnt[j] / n) pairs++;  // viz: pair
        }
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> days(n);
    for (string& day : days) cin >> day;
    cout << countFreePairs(n, m, days) << '\n';
    return 0;
}
