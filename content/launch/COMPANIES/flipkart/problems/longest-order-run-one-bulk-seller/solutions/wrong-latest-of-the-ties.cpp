#include <bits/stdc++.h>
using namespace std;

// Return {length, start} of the longest run with at most one heavy seller.
pair<int, int> longestRun(int n, int k, const vector<int>& seller) {
    vector<int> cnt(100001, 0);
    int heavy = 0, left = 0, best = 0, start = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[seller[r]] == k + 1) heavy++;
        while (heavy > 1) {
            if (cnt[seller[left]] == k + 1) heavy--;
            cnt[seller[left]]--;
            left++;
        }
        if (r - left + 1 >= best) {  // viz: check
            best = r - left + 1;
            start = left + 1;
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> seller(n);
    for (int& x : seller) cin >> x;
    auto [len, start] = longestRun(n, k, seller);
    cout << len << ' ' << start << '\n';
    return 0;
}
