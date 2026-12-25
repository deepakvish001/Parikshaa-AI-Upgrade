#include <bits/stdc++.h>
using namespace std;

int longestBlock(int n, int c, int limit, const vector<int>& a, const vector<int>& d) {
    map<int, int> plays;
    long long total = 0;
    int left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int x = a[right];
        plays[x]++;
        total += d[right];
        while (plays[x] > c || total > limit) {
            plays[a[left]]--;
            total -= d[left];
            left++;
        }
        best = std::max(best, right - left + 1);  // viz: add
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c, limit;
    cin >> n >> c >> limit;
    vector<int> a(n), d(n);
    for (int& x : a) cin >> x;
    for (int& x : d) cin >> x;
    cout << longestBlock(n, c, limit, a, d) << '\n';
    return 0;
}
