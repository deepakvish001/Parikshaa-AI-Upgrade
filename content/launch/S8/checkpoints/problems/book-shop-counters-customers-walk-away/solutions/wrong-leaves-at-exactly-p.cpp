#include <bits/stdc++.h>
using namespace std;

// customers holds {arrive, need}. Return {billed, minute the last bill ends}.
pair<int, long long> billing(int k, long long p, const vector<pair<long long, int>>& customers) {
    priority_queue<long long, vector<long long>, greater<long long>> freeAt;
    for (int i = 0; i < k; i++) freeAt.push(0);
    int served = 0;
    long long last = 0;
    for (auto [arrive, need] : customers) {
        long long start = max(arrive, freeAt.top());
        if (start - arrive < p || start == arrive) {  // viz: customer
            freeAt.pop();
            freeAt.push(start + need);
            served++;
            last = max(last, start + need);
        }
    }
    return {served, last};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long p;
    cin >> n >> k >> p;
    vector<pair<long long, int>> customers(n);
    for (auto& [a, d] : customers) cin >> a >> d;
    auto [served, last] = billing(k, p, customers);
    cout << served << ' ' << last << '\n';
    return 0;
}
