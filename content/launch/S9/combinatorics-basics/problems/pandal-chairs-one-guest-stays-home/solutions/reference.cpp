#include <bits/stdc++.h>
using namespace std;

vector<long long> countWithout(const vector<int>& a) {
    const long long M = 1000000007;
    int n = a.size();
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {a[i], i};
    sort(order.begin(), order.end());
    vector<long long> after(n + 1, 1), answer(n, 0);
    for (int p = n - 1; p >= 0; p--)
        after[p] = after[p + 1] * (max(0, order[p].first - p + 1) % M) % M;
    long long before = 1;
    for (int p = 0; p < n; p++) {
        answer[order[p].second] = before * after[p + 1] % M;  // viz: guest
        before = before * (max(0, order[p].first - p) % M) % M;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<long long> answer = countWithout(a);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
