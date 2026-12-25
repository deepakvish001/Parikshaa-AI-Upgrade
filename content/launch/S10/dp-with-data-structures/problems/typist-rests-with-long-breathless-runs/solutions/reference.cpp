#include <bits/stdc++.h>
using namespace std;

long long minTiredness(int n, long long K, const vector<long long>& len, const vector<long long>& cost) {
    vector<long long> prefix(n + 1, 0), best(n + 1, 0);
    for (int i = 0; i < n; i++) {
        if (len[i] > K) return -1;
        prefix[i + 1] = prefix[i] + len[i];
    }
    vector<int> q(n + 1, 0);
    int head = 0, tail = 1;
    for (int i = 1; i <= n; i++) {
        while (prefix[i] - prefix[q[head]] > K) head++;
        best[i] = best[q[head]] + (i < n ? cost[i - 1] : 0);  // viz: take
        while (tail > head && best[q[tail - 1]] >= best[i]) tail--;
        q[tail++] = i;
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<long long> len(n), cost(n - 1);
    for (auto& x : len) cin >> x;
    for (auto& x : cost) cin >> x;
    cout << minTiredness(n, K, len, cost) << '\n';
    return 0;
}
