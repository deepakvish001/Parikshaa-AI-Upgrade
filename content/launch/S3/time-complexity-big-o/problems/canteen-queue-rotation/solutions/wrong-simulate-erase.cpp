#include <bits/stdc++.h>
using namespace std;

// Bug: does all k moves, and each move is erase(begin()) + push_back.
// erase(begin()) shifts every other element left, so one move is O(n), and k can be 10^18.
int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    for (long long step = 0; step < k; step++) {
        long long front = a[0];
        a.erase(a.begin());
        a.push_back(front);
    }
    for (int j = 0; j < n; j++) cout << a[j] << (j + 1 < n ? ' ' : '\n');
    return 0;
}
