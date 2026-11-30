#include <bits/stdc++.h>
using namespace std;

// Wrong: stops as soon as one log runs out and never copies the lines still left in the other log.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string rest;
    getline(cin, rest);
    vector<string> a(n), b(m);
    for (int k = 0; k < n; k++) getline(cin, a[k]);
    for (int k = 0; k < m; k++) getline(cin, b[k]);
    string out;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i].substr(0, 5) <= b[j].substr(0, 5)) out += a[i++] + '\n';
        else out += b[j++] + '\n';
    }
    cout << out;
    return 0;
}
