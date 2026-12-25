#include <bits/stdc++.h>
using namespace std;

int lead(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

// links holds {u, v}. Return the 1-based number of the first good link, or -1.
int firstBig(int n, int k, const vector<pair<int, int>>& links) {
    vector<int> boss(n + 1), people(n + 1, 1);
    for (int i = 0; i <= n; i++) boss[i] = i;
    for (int i = 0; i < (int)links.size(); i++) {
        int a = lead(boss, links[i].first), b = lead(boss, links[i].second);
        if (a != b) {  // viz: link
            if (people[a] < people[b]) swap(a, b);
            boss[b] = a;
            people[a] = people[links[i].first] + people[links[i].second];
            if (people[a] >= k) return i + 1;
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> links(m);
    for (auto& p : links) cin >> p.first >> p.second;
    cout << firstBig(n, k, links) << '\n';
    return 0;
}
