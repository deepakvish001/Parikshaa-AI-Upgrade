#include <bits/stdc++.h>
using namespace std;

// Total units of water that stand on top of the pillars after the rain.
// The stack holds pillars that can still be the left wall of a pool; heights never go up
// from bottom to top. When a taller pillar i comes, the pillar on top is the floor of a
// dip: fill one flat layer above it, between the new top (left wall) and i (right wall).
long long trappedWater(const vector<long long>& h) {
    long long water = 0;  // up to about 10^11: needs 64 bits
    vector<int> st;
    for (int i = 0; i < (int)h.size(); i++) {
        while (!st.empty() && h[st.back()] < h[i]) {
            int bottom = st.back();
            st.pop_back();
            if (st.empty()) break;  // no wall on the left: the water runs off
            int left = st.back();
            long long width = i - left - 1;
            long long depth = min(h[left], h[i]) - h[bottom];
            water += width * depth;  // viz: layer
        }
        st.push_back(i);  // viz: push
    }
    return water;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> h(n);
        for (auto& x : h) cin >> x;
        out += to_string(trappedWater(h));
        out += '\n';
    }
    cout << out;
    return 0;
}
