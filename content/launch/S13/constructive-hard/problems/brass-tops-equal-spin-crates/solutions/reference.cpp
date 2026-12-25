#include <bits/stdc++.h>
using namespace std;

// Return k crates with 2k weights each.
vector<vector<int>> equalCrates(int k, int a, int d) {
    vector<vector<int>> crates(k);
    int weight = a;
    for (int half = 0; half < 2; half++) {
        for (int i = 0; i < k; i++) {
            for (int j = 0; j < k; j++) {
                int place = half == 0 ? j : k - 1 - j;
                int crate = (i + place) % k;
                crates[crate].push_back(weight);  // viz: top
                weight += d;
            }
        }
    }
    return crates;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, a, d;
    cin >> k >> a >> d;
    string out;
    for (const auto& crate : equalCrates(k, a, d)) {
        for (int x : crate) out += to_string(x) + ' ';
        out.back() = '\n';
    }
    cout << out;
    return 0;
}
