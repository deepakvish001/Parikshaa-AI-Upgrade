#include <bits/stdc++.h>
using namespace std;

// asked is the list of x. Return the team sizes in order.
vector<long long> teamSizes(long long n, const vector<long long>& asked) {
    int small = (int)n;
    n = small;
    vector<long long> result;
    for (long long x : asked) {
        long long first = x, last = x, total = 0;
        while (first <= n) {
            total += (last < n ? last : n) - first + 1;
            first = 2 * first;
            last = 2 * last + 1;
        }
        result.push_back(total);  // viz: team
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int q;
    cin >> n >> q;
    vector<long long> asked(q);
    for (auto& x : asked) cin >> x;
    for (long long total : teamSizes(n, asked)) cout << total << '\n';
    return 0;
}
