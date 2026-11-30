#include <bits/stdc++.h>
using namespace std;

// Bug: no sort before the loop. next_permutation starts from the order as given and only
// walks FORWARD to the last order, so every order that comes before the input order is lost.
// In the first sample the input RK AM PS is the 5th order: only 2 lines are printed, count 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto &s : names) cin >> s;
    string out;
    int count = 0;
    do {
        count++;
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += names[i];
        }
        out += '\n';
    } while (next_permutation(names.begin(), names.end()));
    out += to_string(count) + '\n';
    cout << out;
    return 0;
}
