#include <bits/stdc++.h>
using namespace std;

// Checklist for 1 night: count the trays, take 1 laddoo from every tray, remove the empty trays,
// put the taken laddoos (the count from before) on 1 new tray. The state is the tray sizes sorted
// from big to small. first[state] = the night it was first seen; when a state comes back, the
// nights from first[state] on repeat. k reaches 10^18: k, mu, lam and the index are long long.
string out;

vector<int> nextNight(const vector<int>& trays) {
    int count = (int)trays.size();
    vector<int> nw;
    for (int t : trays) if (t > 1) nw.push_back(t - 1);
    nw.push_back(count);
    sort(nw.rbegin(), nw.rend());
    return nw;
}

vector<int> after(vector<int> state, long long k) {
    sort(state.rbegin(), state.rend());
    map<vector<int>, long long> first;
    vector<vector<int>> states;
    while ((long long)states.size() <= k && !first.count(state)) {
        first[state] = (long long)states.size();
        states.push_back(state);                                      // viz: night
        state = nextNight(state);
    }
    if (k < (long long)states.size()) return states[k];
    long long mu = first[state];
    long long lam = (long long)states.size() - mu;
    long long idx = mu + (k - mu) % lam;                               // viz: jump
    return states[idx];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<int> trays(n);
        for (auto& v : trays) cin >> v;
        vector<int> res = after(trays, k);
        for (size_t i = 0; i < res.size(); i++) {
            if (i) out += ' ';
            out += to_string(res[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
