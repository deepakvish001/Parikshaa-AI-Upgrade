#include <bits/stdc++.h>
using namespace std;

// events: {type, a, b, d}. Return the answers of type 2.
vector<long long> bestDeals(int c, const vector<int>& send, const vector<int>& receive, const vector<array<int, 4>>& events) {
    const long long low = -1000000000000000000LL;
    int n = send.size(), size = 1;
    while (size < n) size *= 2;
    vector<long long> up(2 * size, low), down(2 * size, low), best(2 * size, low);
    auto pull = [&](int v) {
        int a = 2 * v, b = a + 1;
        up[v] = max(up[a], up[b]);
        down[v] = max(down[a], down[b]);
        best[v] = max({best[a], best[b], up[a] + down[b]});
    };
    for (int i = 0; i < n; i++) {
        best[size + i] = (long long)send[i] + receive[i];
        up[size + i] = send[i] + (long long)c * i;
        down[size + i] = receive[i] - (long long)c * i;
    }
    for (int v = size - 1; v > 0; v--) pull(v);
    vector<long long> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int i = e[1] - 1, v = size + i;
            up[v] = e[2] + (long long)c * i;
            down[v] = e[3] - (long long)c * i;
            best[v] = (long long)e[2] + e[3];
            for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
            continue;
        }
        vector<int> left, right;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left.push_back(lo++);
            if (hi & 1) right.push_back(--hi);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        long long sender = low, deal = low;
        for (int v : left) {
            deal = max({deal, best[v], sender + down[v]});  // viz: join
            sender = max(sender, up[v]);
        }
        answers.push_back(deal);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, c;
    cin >> n >> q >> c;
    vector<int> send(n), receive(n);
    for (int& v : send) cin >> v;
    for (int& v : receive) cin >> v;
    vector<array<int, 4>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (long long a : bestDeals(c, send, receive, events)) cout << a << '\n';
    return 0;
}
