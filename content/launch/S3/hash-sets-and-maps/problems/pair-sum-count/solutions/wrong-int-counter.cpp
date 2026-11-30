#include <bits/stdc++.h>
using namespace std;

// Bug: the method is right, but the answer is kept in an int. When all 10^5 entries are
// equal and K is twice that value, the answer is 4999950000, more than 2^31 - 1, and the
// int wraps around.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> count;
    int pairs = 0;
    for (int j = 0; j < n; j++) {
        long long x;
        cin >> x;
        auto it = count.find(k - x);
        if (it != count.end()) pairs += it->second;
        count[x]++;
    }
    cout << pairs << '\n';
    return 0;
}
