#include <bits/stdc++.h>
using namespace std;

// Return the prize of each visitor {x, k}.
vector<int> kthPrizes(const vector<int>& coupons, const vector<pair<int, int>>& visitors) {
    int size = 30 * coupons.size() + 2;
    vector<array<int, 2>> child(size, {0, 0});
    vector<int> below(size, 0);
    int nodes = 1, held = 0;
    for (int c : coupons) {
        int node = 1;
        for (int b = 29; b >= 0; b--) {
            int bit = (c >> b) & 1;
            if (!child[node][bit]) child[node][bit] = ++nodes;
            node = child[node][bit];
            below[node]++;
        }
        held++;  // viz: add
    }
    vector<int> answer;
    for (auto [x, k] : visitors) {
        int node = 1, prize = 0, left = k;
        for (int b = 29; b >= 0; b--) {
            int bit = (x >> b) & 1;
            int high = child[node][bit ^ 1];
            if (below[high] >= left) {
                node = high;
                prize |= 1 << b;
            } else {
                left -= below[high];
                node = child[node][bit];
            }
        }
        answer.push_back(prize);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> coupons(n);
    for (int& c : coupons) cin >> c;
    vector<pair<int, int>> visitors(q);
    for (auto& [x, k] : visitors) cin >> x >> k;
    for (int prize : kthPrizes(coupons, visitors)) cout << prize << '\n';
    return 0;
}
