#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        if (n == 1) {
            // 1 entry that is not 0 can never add up to 0.
            out += "-1\n";  // viz: impossible
            continue;
        }
        vector<int> vals;
        int k = 1;
        if (n % 2 == 1) {
            // Odd n: 3 entries that cancel, then the rest in +k, -k pairs above 3.
            vals = {1, 2, -3};  // viz: triple
            k = 4;
        }
        while ((int) vals.size() < n) {
            vals.push_back(k);
            vals.push_back(-k);  // viz: pair
            k++;
        }
        for (int i = 0; i < n; i++) {
            out += to_string(vals[i]);
            out += (i + 1 < n ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
