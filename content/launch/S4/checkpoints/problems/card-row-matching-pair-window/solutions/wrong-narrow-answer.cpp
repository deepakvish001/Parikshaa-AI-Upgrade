#include <bits/stdc++.h>
using namespace std;

long long atMost(const vector<int>& c, long long limit) {
    if (limit < 0) return 0;
    vector<int> cnt(100001, 0);
    long long score = 0;
    int total = 0;
    int left = 0;
    for (int right = 0; right < (int)c.size(); right++) {
        score += cnt[c[right]];
        cnt[c[right]]++;
        while (score > limit) {
            cnt[c[left]]--;
            score -= cnt[c[left]];
            left++;
        }
        total += right - left + 1;  // viz: card
    }
    return total;
}

// Count the blocks whose number of equal pairs is between lo and hi.
long long countBalancedBlocks(long long lo, long long hi, const vector<int>& c) {
    return atMost(c, hi) - atMost(c, lo - 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long lo, hi;
    cin >> n >> lo >> hi;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << countBalancedBlocks(lo, hi, c) << '\n';
    return 0;
}
