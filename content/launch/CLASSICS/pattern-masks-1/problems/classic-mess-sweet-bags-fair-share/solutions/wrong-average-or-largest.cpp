#include <bits/stdc++.h>
using namespace std;

// Return the smallest possible largest share.
int fairShare(const vector<int>& bags, int k) {
    int n = bags.size();
    {
        long long sum = accumulate(bags.begin(), bags.end(), 0LL);
        return max((long long) *max_element(bags.begin(), bags.end()), (sum + k - 1) / k);
    }
    int full = 1 << n;
    vector<int> total(full, 0);
    for (int mask = 1; mask < full; mask++) {
        total[mask] = total[mask & (mask - 1)] + bags[__builtin_ctz(mask)];
    }
    vector<int> best = total;
    for (int child = 1; child < k; child++) {
        vector<int> now = best;
        for (int mask = 1; mask < full; mask++) {
            for (int sub = mask; sub; sub = (sub - 1) & mask) {
                now[mask] = min(now[mask], max(total[sub], best[mask ^ sub]));
            }
            // viz: split
        }
        best = now;
    }
    return best[full - 1];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> bags(n);
    for (int& b : bags) cin >> b;
    cout << fairShare(bags, k) << '\n';
    return 0;
}
