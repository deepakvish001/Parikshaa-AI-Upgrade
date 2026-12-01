#include <bits/stdc++.h>
using namespace std;

// best[i] = a[i] + max(0, max over j in i-k .. i-1 of best[j] - c*(i - j)). Since
// best[j] - c*(i - j) = (best[j] + c*j) - c*i, the best j has the largest key best[j] + c*j:
// a sliding window maximum, kept in an int[] deque of indices with falling keys.
long long bestWalk(const vector<int>& a, int k, long long c) {
    int n = a.size();
    vector<long long> best(n);  // totals reach 10^10 and keys 2 * 10^10: 64 bits
    vector<int> dq(n);
    int head = 0, tail = 0;
    long long ans = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        while (tail > head && dq[head] < i - k) head++;  // more than k stalls back
        long long carry = 0;
        if (tail > head) carry = max(0LL, best[dq[head]] + c * dq[head] - c * i);
        best[i] = a[i] + carry;
        ans = max(ans, best[i]);  // viz: stall
        long long key = best[i] + c * i;
        while (tail > head && best[dq[tail - 1]] + c * dq[tail - 1] <= key) tail--;  // never better again
        dq[tail++] = i;
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long c;
    cin >> n >> k >> c;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    cout << bestWalk(a, k, c) << '\n';
    return 0;
}
