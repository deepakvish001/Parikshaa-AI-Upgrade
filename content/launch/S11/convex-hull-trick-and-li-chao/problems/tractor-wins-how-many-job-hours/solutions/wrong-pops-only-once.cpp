#include <bits/stdc++.h>
using namespace std;

// fee and rate are for tractors 0..n-1. Return the counts.
vector<long long> hoursWon(int n, long long hours, const vector<long long>& fee, const vector<long long>& rate) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (rate[a] != rate[b]) return rate[a] > rate[b];
        if (fee[a] != fee[b]) return fee[a] < fee[b];
        return a < b;
    });
    vector<int> st;
    vector<long long> start;
    for (int i : order) {
        if (!st.empty() && rate[st.back()] == rate[i]) continue;
        long long first = 1;
        for (int tries = 0; !st.empty() && tries < 2; tries++) {
            int j = st.back();
            if (tries == 1) {
                long long a = fee[i] - fee[j], b = rate[j] - rate[i];
                first = a / b + (a % b > 0 ? 1 : 0);
                break;
            }
            long long up = fee[i] - fee[j], run = rate[j] - rate[i];
            first = up / run + (up % run > 0 ? 1 : 0);  // viz: meet
            if (first > start.back()) break;
            st.pop_back();
            start.pop_back();
        }
        if (st.empty()) first = 1;
        if (first <= hours) {
            st.push_back(i);
            start.push_back(first);  // viz: keep
        }
    }
    vector<long long> won(n, 0);
    for (size_t k = 0; k < st.size(); k++) {
        long long end = k + 1 < st.size() ? start[k + 1] : hours + 1;
        won[st[k]] = end - start[k];
    }
    return won;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long hours;
    cin >> n >> hours;
    vector<long long> fee(n), rate(n);
    for (int i = 0; i < n; i++) cin >> fee[i] >> rate[i];
    vector<long long> won = hoursWon(n, hours, fee, rate);
    for (int i = 0; i < n; i++) cout << won[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
