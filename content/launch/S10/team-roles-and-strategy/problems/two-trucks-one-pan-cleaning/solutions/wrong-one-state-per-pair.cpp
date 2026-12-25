#include <bits/stdc++.h>
using namespace std;

// a, b: (minutes, cut-off) of the two trucks. Return the earliest finish, or -1.
int cleanFinish(int s, const vector<pair<int, int>>& a, const vector<pair<int, int>>& b) {
    const int never = 1000000000;
    int n = a.size(), m = b.size();
    vector<int> onion(m + 1, never), potato(m + 1, never);
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            int first = never, second = never;
            if (i == 0 && j == 0) first = second = 0;
            if (i > 0) {
                first = min(onion[j], potato[j] + s) + a[i - 1].first;
                if (first > a[i - 1].second) first = never;
            }
            if (j > 0) {
                second = min(potato[j - 1], onion[j - 1] + s) + b[j - 1].first;
                if (second > b[j - 1].second) second = never;
            }
            if (first <= second && !(i == 0 && j == 0)) second = never;
            else if (!(i == 0 && j == 0)) first = never;
            onion[j] = first;
            potato[j] = second;
        }
    }
    int best = min(onion[m], potato[m]);
    return best >= never ? -1 : best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<pair<int, int>> a(n), b(m);
    for (auto& p : a) cin >> p.first;
    for (auto& p : a) cin >> p.second;
    for (auto& p : b) cin >> p.first;
    for (auto& p : b) cin >> p.second;
    cout << cleanFinish(s, a, b) << '\n';
    return 0;
}
