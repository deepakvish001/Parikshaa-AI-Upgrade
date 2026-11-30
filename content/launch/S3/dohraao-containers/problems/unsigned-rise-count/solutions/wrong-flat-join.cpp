#include <bits/stdc++.h>
using namespace std;

// Bug: all readings go into 1 long vector, and each sheet is counted from its start up to 1
// reading past its own end. So the last reading of a sheet is also compared with the first
// reading of the next sheet, and a rise across the border is counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> all;
    vector<int> start(q + 1);
    for (int j = 0; j < q; j++) {
        int k;
        cin >> k;
        start[j] = (int)all.size();
        for (int i = 0; i < k; i++) {
            int v;
            cin >> v;
            all.push_back(v);
        }
    }
    start[q] = (int)all.size();
    string out;
    for (int j = 0; j < q; j++) {
        int rises = 0;
        int stop = min(start[j + 1] + 1, (int)all.size());
        for (int i = start[j]; i + 1 < stop; i++)
            if (all[i] < all[i + 1]) rises++;
        out += to_string(rises) + '\n';
    }
    cout << out;
    return 0;
}
