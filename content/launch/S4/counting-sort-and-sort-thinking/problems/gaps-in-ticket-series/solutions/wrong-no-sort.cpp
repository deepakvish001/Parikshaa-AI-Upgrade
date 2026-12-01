#include <bits/stdc++.h>
using namespace std;

// Mistake: it looks for gaps between neighbours in the order the stubs were read, without sorting.
// A gap is only real between neighbours of the sorted list, so it misses numbers and prints
// numbers that some other stub does have.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    string out;
    for (int i = 1; i < n; i++) {
        for (int x = t[i - 1] + 1; x < t[i]; x++) {
            if (!out.empty()) out += ' ';
            out += to_string(x);
        }
    }
    if (out.empty()) out = "NONE";
    cout << out << "\n";
    return 0;
}
