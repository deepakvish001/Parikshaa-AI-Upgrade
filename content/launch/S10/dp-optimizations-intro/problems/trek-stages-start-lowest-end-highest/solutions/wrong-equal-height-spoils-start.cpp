#include <bits/stdc++.h>
using namespace std;

// h[i] is the height of point i. Return the number of good cuts modulo 1000000007.
int countPlans(int n, const vector<int>& h) {
    const int MOD = 1000000007;
    vector<int> ways(n + 1, 0), starts, sums(1, 0), higher;
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        while (!starts.empty() && h[starts.back()] >= h[i]) {
            starts.pop_back();
            sums.pop_back();
        }
        starts.push_back(i);
        sums.push_back((sums.back() + ways[i]) % MOD);
        while (!higher.empty() && h[higher.back()] <= h[i]) higher.pop_back();
        int wall = higher.empty() ? -1 : higher.back();
        int cut = upper_bound(starts.begin(), starts.end(), wall) - starts.begin();
        ways[i + 1] = (sums.back() - sums[cut] + MOD) % MOD;  // viz: stage
        higher.push_back(i);
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << countPlans(n, h) << '\n';
    return 0;
}
