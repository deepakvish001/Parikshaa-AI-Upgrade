#include <bits/stdc++.h>
using namespace std;

// Bug (speed): starts from the smallest arrangement and calls next_permutation again and
// again until it meets the given row, then takes 1 more step. There can be n! arrangements.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    vector<int> cur = a;
    sort(cur.begin(), cur.end());
    while (cur != a) next_permutation(cur.begin(), cur.end());
    bool moved = next_permutation(cur.begin(), cur.end());
    string out;
    for (int k = 0; k < n; k++) {
        if (k) out += ' ';
        out += to_string(cur[k]);
    }
    out += '\n';
    if (!moved) out += "WRAPPED\n";
    cout << out;
    return 0;
}
