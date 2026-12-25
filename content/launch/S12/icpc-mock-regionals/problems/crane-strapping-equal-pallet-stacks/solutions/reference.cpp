#include <bits/stdc++.h>
using namespace std;

// Batch i has c[i] pallets of level e[i]. Return the n heights.
vector<int> towerHeights(int n, const vector<int>& e, const vector<int>& c) {
    vector<int> tower, out;
    for (int i = 0; i < n; i++) {
        int level = e[i], amount = c[i];
        vector<int> leftOver;
        while (amount > 0) {
            if (!tower.empty() && tower.back() == level) {
                tower.pop_back();
                int up = level + 1;
                while (!tower.empty() && tower.back() == up) {
                    tower.pop_back();
                    up++;
                }
                tower.push_back(up);
                amount--;
            }
            if (amount & 1) {
                leftOver.push_back(level);  // viz: odd
            }
            amount >>= 1;
            level++;
        }
        for (int j = (int)leftOver.size() - 1; j >= 0; j--) tower.push_back(leftOver[j]);
        out.push_back(tower.size());  // viz: done
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> e(n), c(n);
    for (int i = 0; i < n; i++) cin >> e[i] >> c[i];
    vector<int> out = towerHeights(n, e, c);
    for (int x : out) cout << x << ' ';
    cout << '\n';
    return 0;
}
