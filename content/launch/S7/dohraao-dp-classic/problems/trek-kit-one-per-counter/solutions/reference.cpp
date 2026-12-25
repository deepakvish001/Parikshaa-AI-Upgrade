#include <bits/stdc++.h>
using namespace std;

// counters[i] is the list of {rent, comfort} of counter i.
int chooseKit(int B, const vector<vector<pair<int, int>>>& counters) {
    vector<int> best(B + 1, -1);
    best[0] = 0;
    for (const auto& items : counters) {
        vector<int> fresh(B + 1, -1);
        for (auto [p, h] : items)
            for (int s = p; s <= B; s++)
                if (best[s - p] >= 0) fresh[s] = max(fresh[s], best[s - p] + h);
        best = fresh;  // viz: counter
    }
    return *max_element(best.begin(), best.end());
}

int main() {
    int c, B;
    cin >> c >> B;
    vector<vector<pair<int, int>>> counters(c);
    for (auto& items : counters) {
        int k;
        cin >> k;
        items.resize(k);
        for (auto& [p, h] : items) cin >> p >> h;
    }
    cout << chooseKit(B, counters) << '\n';
    return 0;
}
