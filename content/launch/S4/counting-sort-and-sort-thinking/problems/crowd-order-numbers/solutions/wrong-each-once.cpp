#include <bits/stdc++.h>
using namespace std;

// Bug: orders the codes correctly but prints each code only once, not once per slip.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<pair<int, long long>> groups;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        groups.push_back({-(j - i), a[i]});
        i = j;
    }
    sort(groups.begin(), groups.end());
    string out;
    for (auto &g : groups) {
        if (!out.empty()) out += ' ';
        out += to_string(g.second);
    }
    cout << out << '\n';
    return 0;
}
