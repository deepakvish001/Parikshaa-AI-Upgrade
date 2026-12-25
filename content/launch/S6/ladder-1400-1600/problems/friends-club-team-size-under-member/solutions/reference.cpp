#include <bits/stdc++.h>
using namespace std;

// Return the team size for each member in asked.
vector<long long> teamSizes(long long n, const vector<long long>& asked) {
    vector<long long> sizes;
    for (long long k : asked) {
        long long first = k, last = k, total = 0;
        while (first <= n) {
            total += min(last, n) - first + 1;  // viz: level
            first = 2 * first;
            last = 2 * last + 1;
        }
        sizes.push_back(total);
    }
    return sizes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int q;
    cin >> n >> q;
    vector<long long> asked(q);
    for (auto& k : asked) cin >> k;
    for (long long size : teamSizes(n, asked)) cout << size << ' ';
    cout << '\n';
    return 0;
}
