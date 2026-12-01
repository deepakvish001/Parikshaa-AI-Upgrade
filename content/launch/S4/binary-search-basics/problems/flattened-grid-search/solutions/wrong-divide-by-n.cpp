#include <bits/stdc++.h>
using namespace std;

// Bug: turns a reading place i into (shelf, slot) with i / n and i % n, dividing by the number of shelves
// instead of the number of slots per shelf. It only works when n == m.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> flat(n * m);
    for (auto &v : flat) cin >> v;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int i = lower_bound(flat.begin(), flat.end(), x) - flat.begin();
        if (i < n * m && flat[i] == x) out += to_string(i / n + 1) + " " + to_string(i % n + 1);
        else out += "-1";
        out += '\n';
    }
    cout << out;
    return 0;
}
