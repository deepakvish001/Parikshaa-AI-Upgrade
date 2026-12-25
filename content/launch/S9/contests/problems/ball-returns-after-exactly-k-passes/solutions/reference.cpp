#include <bits/stdc++.h>
using namespace std;

// p[i] is the player that player i passes to; p[0] is not used.
int fewestSwaps(int n, int k, const vector<int>& p) {
    vector<bool> seen(n + 1, false);
    vector<int> lengths;
    for (int start = 1; start <= n; start++) {
        int len = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = true;
            len++;
        }
        if (len) lengths.push_back(len);
    }
    int first = lengths[0];
    if (first >= k) return first == k ? 0 : 1;
    int need = k - first;
    vector<int> others(lengths.begin() + 1, lengths.end());
    sort(others.rbegin(), others.rend());
    int least = 0, have = 0;
    while (have < need) {
        have += others[least];  // viz: take
        least++;
    }
    vector<int> fewest(need + 1, n + 1);
    fewest[0] = 0;
    for (size_t i = 0, j = 0; i < others.size(); i = j) {
        while (j < others.size() && others[j] == others[i]) j++;
        for (int left = j - i, take = 1; left > 0; take *= 2) {
            int t = min(take, left), w = others[i] * t;  // t equal circles as one bundle
            left -= t;
            for (int s = need; s >= w; s--) fewest[s] = min(fewest[s], fewest[s - w] + t);  // viz: pack
        }
    }
    return fewest[need] == least ? least : least + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> p(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> p[i];
    cout << fewestSwaps(n, k, p) << '\n';
    return 0;
}
