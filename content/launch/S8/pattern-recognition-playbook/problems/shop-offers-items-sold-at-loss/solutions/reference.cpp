#include <bits/stdc++.h>
using namespace std;

// offers holds {l, r, d}. Return {number of loss items, first loss item or 0}.
pair<int, int> lossItems(const vector<long long>& margin, const vector<array<int, 3>>& offers) {
    int n = margin.size();
    vector<long long> change(n + 2, 0);
    for (auto& o : offers) {
        change[o[0]] += o[2];
        change[o[1] + 1] -= o[2];
    }
    long long cut = 0;
    int lost = 0, first = 0;
    for (int item = 1; item <= n; item++) {
        cut += change[item];  // viz: walk
        if (cut > margin[item - 1]) {
            lost++;  // viz: loss
            if (first == 0) first = item;
        }
    }
    return {lost, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> margin(n);
    for (auto& x : margin) cin >> x;
    vector<array<int, 3>> offers(q);
    for (auto& o : offers) cin >> o[0] >> o[1] >> o[2];
    auto [lost, first] = lossItems(margin, offers);
    cout << lost << ' ' << first << '\n';
    return 0;
}
