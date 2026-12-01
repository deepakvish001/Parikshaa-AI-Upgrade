#include <bits/stdc++.h>
using namespace std;

// Bug: reads "pairwise distinct" as "each code differs from the one before it", so it
// cuts only between 2 equal neighbours. For 1 2 1 2 1 it keeps 1 block of length 5,
// but that block holds 1 three times; the answer is 3 blocks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        vector<int> lengths;
        int start = 0;
        for (int i = 1; i < n; i++) {
            if (a[i] == a[i - 1]) {
                lengths.push_back(i - start);
                start = i;
            }
        }
        lengths.push_back(n - start);
        out += to_string(lengths.size()) + "\n";
        for (size_t b = 0; b < lengths.size(); b++)
            out += to_string(lengths[b]) + (b + 1 < lengths.size() ? " " : "\n");
    }
    cout << out;
    return 0;
}
