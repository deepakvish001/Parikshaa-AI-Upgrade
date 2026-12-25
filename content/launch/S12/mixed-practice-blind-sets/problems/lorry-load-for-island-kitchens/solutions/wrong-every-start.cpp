#include <bits/stdc++.h>
using namespace std;

int solve(const vector<int>& need, const vector<int>& c) {
    int size = 1 << need.size(), n = c.size(), best = -1;
    for (int l = 0; l < n; l++) {
        vector<long long> have(size, 0);
        for (int r = l; r < n; r++) {
            bool fine = true;
            for (int group = 1; group < size; group++) {
                long long want = 0;
                for (size_t j = 0; j < need.size(); j++)
                    if (group >> j & 1) want += need[j];
                if (group & c[r]) have[group]++;
                if (have[group] < want) fine = false;
            }
            if (fine) {
                if (best < 0 || r - l + 1 < best) best = r - l + 1;
                break;
            }
        }
    }
    return best;
}
int main() {
    int n, m;
    cin >> n >> m;
    vector<int> need(m), c(n);
    for (int& v : need) cin >> v;
    for (int& v : c) cin >> v;
    cout << solve(need, c) << '\n';
}
