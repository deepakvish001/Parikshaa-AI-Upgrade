#include <bits/stdc++.h>
using namespace std;

// Return the number of valid ways modulo 1000000007.
long long countCuts(const vector<int>& s) {
    const long long mod = 1000000007;
    long long ways = 1;
    vector<int> starts, faster;
    vector<long long> sums = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        while (!faster.empty() && s[faster.back()] <= s[i]) faster.pop_back();
        int wall = faster.empty() ? -1 : faster.back();
        faster.push_back(i);
        while (!starts.empty() && s[starts.back()] >= s[i]) {
            starts.pop_back();
            sums.pop_back();
        }
        starts.push_back(i);
        sums.push_back((sums.back() + ways) % mod);
        int first = upper_bound(starts.begin(), starts.end(), wall) - starts.begin();
        ways = (sums.back() - sums[first] + mod) % mod;  // viz: boat
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    cout << countCuts(s) << '\n';
    return 0;
}
