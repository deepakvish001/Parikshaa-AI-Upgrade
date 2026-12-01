#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: counts every slip's code by scanning the whole list again.
// That is n * n steps, 4 * 10^10 for 2 * 10^5 slips.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    vector<pair<int, long long>> key(n);
    for (int i = 0; i < n; i++) {
        int c = 0;
        for (int j = 0; j < n; j++) if (a[j] == a[i]) c++;
        key[i] = {-c, a[i]};
    }
    sort(key.begin(), key.end());
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(key[i].second);
    }
    cout << out << '\n';
    return 0;
}
