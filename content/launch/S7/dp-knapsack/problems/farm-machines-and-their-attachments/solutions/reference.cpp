#include <bits/stdc++.h>
using namespace std;

int bestGain(int n, int m, int B, const vector<int>& mcost, const vector<int>& mgain, const vector<int>& owner,
             const vector<int>& acost, const vector<int>& again) {
    vector<vector<int>> parts(n);
    for (int k = 0; k < m; k++) parts[owner[k] - 1].push_back(k);
    vector<int> best(B + 1, 0);
    for (int j = 0; j < n; j++) {
        int base = mcost[j];
        if (base > B) continue;
        vector<int> take(best.begin(), best.begin() + (B - base + 1));
        for (int& x : take) x += mgain[j];
        for (int k : parts[j])
            for (int c = (int)take.size() - 1; c >= acost[k]; c--) take[c] = max(take[c], take[c - acost[k]] + again[k]);
        for (int c = base; c <= B; c++) best[c] = max(best[c], take[c - base]);
        int now = best[B];  // viz: machine
        (void)now;
    }
    return best[B];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, B;
    cin >> n >> m >> B;
    vector<int> mcost(n), mgain(n), owner(m), acost(m), again(m);
    for (int j = 0; j < n; j++) cin >> mcost[j] >> mgain[j];
    for (int k = 0; k < m; k++) cin >> owner[k] >> acost[k] >> again[k];
    cout << bestGain(n, m, B, mcost, mgain, owner, acost, again) << '\n';
    return 0;
}
