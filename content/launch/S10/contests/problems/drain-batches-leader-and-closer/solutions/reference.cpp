#include <bits/stdc++.h>
using namespace std;

// m[0..n-1] are the memories, low and high are L and K. Return the count modulo 1000000007.
long long drainPlans(const vector<int>& m, int low, int high) {
    const long long mod = 1000000007;
    int n = m.size();
    vector<long long> ways(n + 1, 0), total(1, 0);
    vector<int> tall, small;
    ways[0] = 1;
    for (int end = 1; end <= n; end++) {
        int value = m[end - 1];
        while (!tall.empty() && m[tall.back() - 1] <= value) {
            tall.pop_back();
            total.pop_back();
        }
        tall.push_back(end);
        total.push_back((total.back() + ways[end - 1]) % mod);
        while (!small.empty() && m[small.back() - 1] > value) small.pop_back();
        int wall = small.empty() ? 0 : small.back();
        small.push_back(end);
        int left = lower_bound(tall.begin(), tall.end(), std::max(wall + 1, end - high + 1)) - tall.begin();
        int right = upper_bound(tall.begin(), tall.end(), end - low + 1) - tall.begin();
        if (right > left) {
            ways[end] = (total[right] - total[left] + mod) % mod;  // viz: add
        } else {
            ways[end] = 0;  // viz: none
        }
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, low, high;
    cin >> n >> low >> high;
    vector<int> m(n);
    for (int& x : m) cin >> x;
    cout << drainPlans(m, low, high) << '\n';
    return 0;
}
