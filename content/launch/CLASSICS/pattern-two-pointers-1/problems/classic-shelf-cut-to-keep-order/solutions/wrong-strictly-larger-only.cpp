#include <bits/stdc++.h>
using namespace std;

int shortestCut(const vector<int>& a) {
    int n = a.size();
    int left = 0;
    while (left + 1 < n && a[left] <= a[left + 1]) left++;
    if (left == n - 1) return 0;
    int right = n - 1;
    while (a[right - 1] <= a[right]) right--;
    int best = std::min(n - left - 1, right);
    int j = right;
    for (int i = 0; i <= left; i++) {
        while (j < n && a[j] <= a[i]) j++;  // viz: skip
        best = std::min(best, j - i - 1);  // viz: join
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << shortestCut(a) << '\n';
    return 0;
}
