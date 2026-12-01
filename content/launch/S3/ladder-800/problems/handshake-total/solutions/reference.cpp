#include <bits/stdc++.h>
using namespace std;

// Every pair of teams plays once, except the pairs inside the block.
// n can be 10^9, so n * (n - 1) is about 10^18: read into long long BEFORE multiplying.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        long long n, m;
        cin >> n >> m;
        long long all_pairs = n * (n - 1) / 2;                                 // viz: all
        long long block_pairs = m * (m - 1) / 2;                               // viz: block
        out += to_string(all_pairs - block_pairs) + "\n";                      // viz: answer
    }
    cout << out;
    return 0;
}
