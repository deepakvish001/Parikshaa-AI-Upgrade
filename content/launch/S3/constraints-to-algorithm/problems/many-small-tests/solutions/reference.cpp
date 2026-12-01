#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000000;
// One table for all vans, made once. After each van we clear only the slots it used,
// so the total work is O(sum of n), not O(t * 10^6).
static bool seen[MAXV + 1];

int stops(const vector<int>& vals) {
    int count = 0;
    for (int v : vals) {
        if (!seen[v]) {
            seen[v] = true;
            count++;                              // viz: new
        }
    }
    for (int v : vals) {
        seen[v] = false;                          // viz: reset
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    vector<int> vals;
    for (int k = 0; k < t; k++) {
        int n;
        cin >> n;
        vals.assign(n, 0);
        for (int& v : vals) cin >> v;
        out += to_string(stops(vals));            // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
