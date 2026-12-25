#include <bits/stdc++.h>
using namespace std;

// count[i] blankets of colour i. Return the smallest safe number of blankets, or -1.
long long fewestPicks(const vector<int>& count_, int k, int m) {
    long long worst = 0;
    vector<int> extra;
    int ready = 0;
    for (int a : count_) {
        worst += std::min(a, k - 1);  // viz: colour
        extra.push_back(a - std::min(a, k - 1));
        if (a >= k) ready++;
    }
    if (ready < m) return -1;
    sort(extra.rbegin(), extra.rend());
    for (int i = 0; i < m - 1; i++) worst += extra[i];
    return worst + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, k, m;
    cin >> c >> k >> m;
    vector<int> blankets(c);
    for (int& a : blankets) cin >> a;
    cout << fewestPicks(blankets, k, m) << '\n';
    return 0;
}
