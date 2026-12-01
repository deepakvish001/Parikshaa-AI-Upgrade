#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: checklist steps in the wrong order. It removes the empty trays first and
// only then counts the trays for the new one, so a night that empties a tray makes the new tray
// too small, and laddoos disappear.
vector<int> nextNight(const vector<int>& trays) {
    vector<int> nw;
    for (int t : trays) if (t > 1) nw.push_back(t - 1);
    int count = (int)nw.size();
    if (count == 0) count = (int)trays.size();
    nw.push_back(count);
    sort(nw.rbegin(), nw.rend());
    return nw;
}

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
        vector<int> state(n);
        for (auto& v : state) cin >> v;
        sort(state.rbegin(), state.rend());
        map<vector<int>, long long> first;
        vector<vector<int>> states;
        while ((long long)states.size() <= k && !first.count(state)) {
            first[state] = (long long)states.size();
            states.push_back(state);
            state = nextNight(state);
        }
        vector<int> res;
        if (k < (long long)states.size()) res = states[k];
        else {
            long long mu = first[state], lam = (long long)states.size() - mu;
            res = states[mu + (k - mu) % lam];
        }
        for (size_t i = 0; i < res.size(); i++) {
            if (i) out += ' ';
            out += to_string(res[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
