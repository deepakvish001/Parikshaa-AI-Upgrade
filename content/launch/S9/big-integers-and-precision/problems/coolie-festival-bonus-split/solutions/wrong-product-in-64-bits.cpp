#include <bits/stdc++.h>
using namespace std;

// Return the rupees of each coolie.
vector<long long> shareBonus(long long money, const vector<long long>& bags) {
    int n = bags.size();
    long long total = 0;
    for (long long b : bags) total += b;
    vector<long long> pay(n), rest(n);
    long long left = money;
    for (int i = 0; i < n; i++) {
        long long product = (long long)((unsigned long long)money * (unsigned long long)bags[i]);
        pay[i] = (long long)(product / total);  // viz: share
        rest[i] = (long long)(product % total);
        left -= pay[i];
    }
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    stable_sort(order.begin(), order.end(), [&](int x, int y) { return rest[x] > rest[y]; });
    for (long long k = 0; k < left && k < n; k++) {
        pay[order[k]]++;  // viz: extra
    }
    return pay;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long money;
    cin >> n >> money;
    vector<long long> bags(n);
    for (auto& b : bags) cin >> b;
    vector<long long> pay = shareBonus(money, bags);
    for (int i = 0; i < n; i++) cout << pay[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
