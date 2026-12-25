#include <bits/stdc++.h>
using namespace std;

// Return the number of ways modulo 1000000007.
long long shiftSplits(const vector<int>& bill) {
    const long long mod = 1000000007;
    long long ways = 1;
    vector<int> starts, high;
    vector<long long> sums{0};
    for (int i = 0; i < (int)bill.size(); i++) {
        int x = bill[i];
        while (!starts.empty() && bill[starts.back()] > x) {
            starts.pop_back();
            sums.pop_back();
        }
        starts.push_back(i);
        sums.push_back((sums.back() + ways) % mod);  // viz: open
        while (!high.empty() && bill[high.back()] <= x) high.pop_back();
        int wall = high.empty() ? -1 : high.back();
        high.push_back(i);
        int cut = upper_bound(starts.begin(), starts.end(), wall) - starts.begin();
        ways = (sums.back() - sums[cut] + mod) % mod;  // viz: count
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bill(n);
    for (int& x : bill) cin >> x;
    cout << shiftSplits(bill) << '\n';
    return 0;
}
