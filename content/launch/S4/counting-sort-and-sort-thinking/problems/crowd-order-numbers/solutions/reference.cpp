#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());
    // After sorting, equal codes stand together. Each run of equal codes is 1 group.
    // A group is stored as (-count, code), so the default pair order is: more slips first,
    // and on an equal count the smaller code first.
    vector<pair<int, long long>> groups;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        groups.push_back({-(j - i), a[i]});   // viz: run
        i = j;
    }
    sort(groups.begin(), groups.end());
    string out;
    for (auto &g : groups) {
        int c = -g.first;   // viz: emit
        string v = to_string(g.second);
        for (int t = 0; t < c; t++) {
            if (!out.empty()) out += ' ';
            out += v;
        }
    }
    out += '\n';
    cout << out;
    return 0;
}
