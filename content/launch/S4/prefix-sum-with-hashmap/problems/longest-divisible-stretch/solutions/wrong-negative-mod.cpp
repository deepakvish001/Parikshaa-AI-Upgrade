#include <bits/stdc++.h>
using namespace std;

// Bug: uses pre % k as the key. In C++ a negative prefix gives a negative remainder (-3 % 4 is -3),
// so a negative prefix and a positive one that differ by a multiple of k are never matched.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> first;
    first[0] = 0;
    long long pre = 0;
    int best = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre += x;
        long long rem = pre % k;
        auto it = first.find(rem);
        if (it == first.end()) first[rem] = i;
        else best = max(best, i - it->second);
    }
    cout << best << "\n";
    return 0;
}
