#include <bits/stdc++.h>
using namespace std;

// cnt[j] sacks weigh 2^j kg. Return one answer for each plan.
vector<int> fewestCarts(int n, int k, int q, const vector<int>& cap, const vector<int>& cnt, const vector<int>& trips) {
    vector<int> order(cap);
    sort(order.rbegin(), order.rend());
    vector<vector<long long>> spaces(k, vector<long long>(n + 1, 0));
    vector<long long> demand(k, 0);
    long long total = 0;
    for (int j = k - 1; j >= 0; j--) {
        total = total * 2 + cnt[j];
        demand[j] = total;
        if (j == 0) {
            long long sum = 0;
            for (int i = 0; i < n; i++) sum += order[i], spaces[0][i + 1] = sum;
            for (int s = 1; s < k; s++)
                for (int i = 0; i < n; i++) spaces[s][i + 1] = spaces[0][i + 1] >> s;
        }
        for (int i = 0; i < n; i++) spaces[j][i + 1] = spaces[0][i + 1];
    }
    vector<int> answers;
    for (int limit : trips) {
        int hired = 0;
        for (int j = k - 1; j >= 0; j--) {
            long long need = (demand[j] + limit - 1) / limit;  // viz: size
            if (hired <= n && spaces[j][hired] < need)
                hired = lower_bound(spaces[j].begin() + hired + 1, spaces[j].end(), need) - spaces[j].begin();
        }
        answers.push_back(hired <= n ? hired : -1);  // viz: plan
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> cap(n), cnt(k), trips(q);
    for (auto& v : cap) cin >> v;
    for (auto& v : cnt) cin >> v;
    for (auto& v : trips) cin >> v;
    vector<int> answers = fewestCarts(n, k, q, cap, cnt, trips);
    for (int i = 0; i < q; i++) cout << (i ? " " : "") << answers[i];
    cout << '\n';
    return 0;
}
