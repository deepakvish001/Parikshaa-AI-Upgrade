#include <bits/stdc++.h>
using namespace std;

vector<long long> rateCuts(int n, long long H, const vector<long long>& fee, const vector<long long>& rate) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (rate[a] != rate[b]) return rate[a] > rate[b];
        return fee[a] < fee[b];
    });
    vector<long long> fees, rates, starts;
    for (int i : order) {
        long long f = fee[i], r = rate[i];
        if (!rates.empty() && rates.back() == r) { fees.pop_back(); rates.pop_back(); starts.pop_back(); }
        long long cross = 1;
        while (!rates.empty()) {
            long long gap = f - fees.back(), fall = rates.back() - r;
            cross = gap > 0 ? (gap + fall - 1) / fall : 1;
            if (cross > starts.back()) break;
            fees.pop_back();
            rates.pop_back();
            starts.pop_back();
            cross = 1;
        }
        if (cross <= H) {
            fees.push_back(f);
            rates.push_back(r);
            starts.push_back(cross);
        }
    }
    int size = fees.size();
    vector<long long> out;
    for (int i = 0; i < n; i++) {
        long long mine = fee[i];
        auto value = [&](int k, long long h) {
            long long top = fees[k] + rates[k] * h - mine;
            return top / h - (top % h < 0 ? 1 : 0);
        };
        int at = lower_bound(fees.begin(), fees.end(), mine) - fees.begin();
        long long best = value(at < size ? at : size - 1, at < size ? starts[at] : H);
        if (at > 0) best = max(best, value(at - 1, at < size ? starts[at] - 1 : H));
        long long cut = max(0LL, rate[i] - best);
        out.push_back(cut <= rate[i] ? cut : -1);  // viz: cut
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long H;
    cin >> n >> H;
    vector<long long> fee(n), rate(n);
    for (int i = 0; i < n; i++) cin >> fee[i] >> rate[i];
    for (long long v : rateCuts(n, H, fee, rate)) cout << v << ' ';
    cout << '\n';
    return 0;
}
