#include <bits/stdc++.h>
using namespace std;

void place(const vector<int>& w, int i, int total, int used, unordered_map<int, int>& best) {
    if (i == (int)w.size()) {
        auto it = best.find(total);
        if (it == best.end()) best[total] = used;
        else if (used < it->second) it->second = used;
        return;
    }
    place(w, i + 1, total, used, best);
    place(w, i + 1, total + w[i], used + 1, best);
    place(w, i + 1, total - w[i], used + 1, best);
}

// Return the answer for every parcel.
vector<int> fewestWeights(const vector<int>& weights, const vector<int>& parcels) {
    unordered_map<int, int> best;
    best.reserve(1 << 20);
    place(weights, 0, 0, 0, best);
    vector<int> out;
    for (int t : parcels) {
        out.push_back(best.count(t) ? best[t] : -1);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> weights(n), parcels(q);
    for (int& w : weights) cin >> w;
    for (int& t : parcels) cin >> t;
    vector<int> out = fewestWeights(weights, parcels);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
