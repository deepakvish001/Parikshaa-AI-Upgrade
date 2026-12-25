#include <bits/stdc++.h>
using namespace std;

// Return the number of trees modulo 1000000007.
int countFamilies(const vector<int>& first, const vector<int>& last) {
    int n = first.size();
    vector<int> where(n + 1, 0);
    for (int i = 0; i < n; i++) where[last[i]] = i;
    long long ways = 1;
    for (int i = 0; i + 1 < n; i++) {
        int p = first[i], after = where[first[i + 1]] + 1;
        ways = ways * (after < n && last[after] == p ? 2 : 1) % 1000000007;  // viz: pair
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> first(n), last(n);
    for (int& x : first) cin >> x;
    for (int& x : last) cin >> x;
    cout << countFamilies(first, last) << '\n';
    return 0;
}
