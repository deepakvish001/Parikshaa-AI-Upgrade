#include <bits/stdc++.h>
using namespace std;

int countBindings(int n, const vector<int>& t) {
    const long long MOD = 1000000007;
    vector<int> starts, taller;
    vector<long long> running(1, 0), ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        int x = t[i - 1];
        while (!starts.empty() && t[starts.back() - 1] > x) {
            starts.pop_back();
            running.pop_back();
        }
        while (!taller.empty() && t[taller.back() - 1] <= x) taller.pop_back();
        int wall = taller.empty() ? 0 : taller.back();
        int first = upper_bound(starts.begin(), starts.end(), wall) - starts.begin();
        ways[i] = (running[starts.size()] - running[first] + ways[i - 1] + MOD) % MOD;  // viz: take
        starts.push_back(i);
        running.push_back((running.back() + ways[i - 1]) % MOD);
        taller.push_back(i);
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << countBindings(n, t) << '\n';
    return 0;
}
