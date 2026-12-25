#include <bits/stdc++.h>
using namespace std;

// Each event is {1, l, r, v}, {2, l, r} or {3, l, r}. Return the answers in order.
vector<long long> jamRecords(int n, const vector<long long>& score, const vector<vector<int>>& events) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<long long> score(n);
    for (int i = 0; i < n; i++) {
        if (i < k) cin >> score[i];
        else score[i] = score[i - k];
    }
    vector<vector<int>> events(q);
    for (auto& e : events) {
        int kind;
        cin >> kind;
        e.assign(kind == 1 ? 4 : 3, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (long long a : jamRecords(n, score, events)) cout << a << '\n';
    return 0;
}
