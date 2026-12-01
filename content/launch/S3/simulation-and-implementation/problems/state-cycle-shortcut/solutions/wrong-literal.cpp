#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: runs every night, exactly as the statement says. Correct, but k reaches 10^18.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<int> trays(n);
        for (auto& v : trays) cin >> v;
        for (long long night = 0; night < k; night++) {
            int count = (int)trays.size();
            vector<int> nw;
            for (int v : trays) if (v > 1) nw.push_back(v - 1);
            nw.push_back(count);
            trays = nw;
        }
        sort(trays.rbegin(), trays.rend());
        for (size_t i = 0; i < trays.size(); i++) {
            if (i) out += ' ';
            out += to_string(trays[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
