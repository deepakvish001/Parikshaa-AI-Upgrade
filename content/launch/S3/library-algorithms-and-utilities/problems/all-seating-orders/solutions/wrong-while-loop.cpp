#include <bits/stdc++.h>
using namespace std;

// Bug: a plain while loop calls next_permutation BEFORE printing, so the sorted order, the
// very first one, is never printed. The first sample prints 5 orders and the count 5, not 6.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto &s : names) cin >> s;
    sort(names.begin(), names.end());
    string out;
    int count = 0;
    while (next_permutation(names.begin(), names.end())) {
        count++;
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += names[i];
        }
        out += '\n';
    }
    out += to_string(count) + '\n';
    cout << out;
    return 0;
}
