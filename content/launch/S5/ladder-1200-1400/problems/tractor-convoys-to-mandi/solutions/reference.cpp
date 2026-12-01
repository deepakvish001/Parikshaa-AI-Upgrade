#include <bits/stdc++.h>
using namespace std;

struct Convoy {
    long long dist, speed;  // the leader would reach the mandi at time dist / speed
    int size;
};

vector<int> convoys(long long D, vector<pair<long long, long long>> tractors) {
    // Go from the back of the road to the front.
    sort(tractors.begin(), tractors.end());
    // st: convoys behind the current tractor; times strictly fall from the bottom to the top.
    vector<Convoy> st;
    for (auto [p, v] : tractors) {
        long long d = D - p;
        int size = 1;
        // A convoy right behind with time <= d / v catches this tractor. Compare without division:
        // db / vb <= d / v  <=>  db * v <= d * vb. Both products are at most 10^18: fits in long long.
        while (!st.empty() && st.back().dist * v <= d * st.back().speed) {
            size += st.back().size;
            st.pop_back();  // viz: merge
        }
        st.push_back({d, v, size});  // viz: push
    }
    vector<int> sizes;
    for (int i = (int)st.size() - 1; i >= 0; i--) sizes.push_back(st[i].size);
    return sizes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long D;
    cin >> n >> D;
    vector<pair<long long, long long>> tractors(n);
    for (auto& t : tractors) cin >> t.first >> t.second;
    vector<int> sizes = convoys(D, tractors);
    string out = to_string(sizes.size()) + "\n";
    for (size_t i = 0; i < sizes.size(); i++) {
        if (i) out += ' ';
        out += to_string(sizes[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
