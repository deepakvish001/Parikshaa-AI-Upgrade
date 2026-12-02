#include <bits/stdc++.h>
using namespace std;

// Mistake: removes readings from the ends one side at a time, always from the side whose
// extreme reading is farther from its neighbour. Looking 1 step ahead is not enough.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int g;
    long long k;
    cin >> g >> k;
    vector<pair<long long, long long>> gr(g);
    for (auto& [x, c] : gr) cin >> x >> c;
    sort(gr.begin(), gr.end());
    int l = 0, r = g - 1;
    while (k > 0 && l < r) {
        long long leftGap = gr[l + 1].first - gr[l].first, rightGap = gr[r].first - gr[r - 1].first;
        int side = leftGap >= rightGap ? l : r;
        long long take = min(k, gr[side].second);
        gr[side].second -= take;
        k -= take;
        if (gr[side].second == 0) {
            if (side == l) l++;
            else r--;
        }
    }
    cout << gr[r].first - gr[l].first << "\n";
    return 0;
}
