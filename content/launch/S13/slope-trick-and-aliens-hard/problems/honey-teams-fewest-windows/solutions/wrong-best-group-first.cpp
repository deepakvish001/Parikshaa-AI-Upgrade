#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, width;
    long long need;
    cin >> n >> width >> need;
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> pre[i];
        pre[i] += pre[i - 1];
    }
    vector<pair<long long, int>> groups;
    for (int i = width; i <= n; i++) groups.push_back({-(pre[i] - pre[i - width]), i});
    sort(groups.begin(), groups.end());
    vector<char> used(n + 1, 0);
    long long got = 0;
    int teams = 0;
    for (auto [minus, end] : groups) {
        if (used[end] || used[end - width + 1]) continue;
        for (int j = end - width + 1; j <= end; j++) used[j] = 1;
        got -= minus;
        teams++;
        if (got >= need) {
            cout << teams << '\n';
            return 0;
        }
    }
    cout << -1 << '\n';
}
