#include <bits/stdc++.h>
using namespace std;

// p[i] is the rocket on stand i (1-based). Return the beats, each a list of pairs.
vector<vector<pair<int, int>>> swapBeats(int n, const vector<int>& p) {
    vector<char> seen(n + 1, 0);
    vector<pair<int, int>> first, second;
    for (int start = 1; start <= n; start++) {
        vector<int> loop;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            loop.push_back(at);  // viz: walk
        }
        int len = loop.size();
        for (int j = 1; j < (len + 1) / 2; j++) first.push_back({loop[j], loop[len - j]});  // viz: first
        for (int j = 0; j < len; j++) {
            int other = ((1 - j) % len + len) % len;
            if (j < other) second.push_back({loop[j], loop[other]});  // viz: second
        }
    }
    vector<vector<pair<int, int>>> beats;
    if (!first.empty()) beats.push_back(first);
    if (!second.empty()) beats.push_back(second);
    return beats;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> p[i];
    auto beats = swapBeats(n, p);
    cout << beats.size() << '\n';
    for (auto& beat : beats) {
        cout << beat.size() << '\n';
        for (auto& pr : beat) cout << pr.first << ' ' << pr.second << '\n';
    }
    return 0;
}
