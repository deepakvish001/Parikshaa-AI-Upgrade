#include <bits/stdc++.h>
using namespace std;

using Key = pair<vector<int>, vector<int>>;

int main() {
    int k, c, n, d;
    cin >> k >> c >> n >> d;
    const long long P = 998244353;
    vector<int> order(k), first(c);
    for (int i = 0; i < k; i++) order[i] = i + 1;
    for (int i = 0; i < c; i++) first[i] = i + 1;
    map<Key, vector<long long>> now;
    now[{order, first}] = vector<long long>(d + 1, 0);
    now[{order, first}][0] = 1;
    for (int guest = 0; guest < n; guest++) {
        map<Key, vector<long long>> after;
        for (auto& [key, lists] : now) {
            const vector<int>& h = key.second;
            for (int wish = 1; wish <= k; wish++) {
                vector<int> o = key.first, to = h;
                int j = (int)(std::find(o.begin(), o.end(), wish) - o.begin()) + 1;
                o.erase(o.begin() + (j - 1));
                o.insert(o.begin(), wish);
                if (j > h[c - 1]) {
                    for (int t = 1; t < c; t++) to[t] = h[t] + 1;
                } else {
                    for (int t = 0; h[t] < j; t++) to[t + 1] = h[t] + 1;
                }
                to[0] = 1;
                int extra = (j > c && j <= h[c - 1]) ? 1 : 0;
                auto& row = after[{o, to}];
                if (row.empty()) row.assign(d + 1, 0);
                for (int e = 0; e + extra <= d; e++) row[e + extra] = (row[e + extra] + lists[e]) % P;
            }
        }
        now = after;
    }
    long long answer = 0;
    for (auto& [key, lists] : now) answer += lists[d];
    cout << answer % P << '\n';
}
