#include <bits/stdc++.h>
using namespace std;

int fewestLeft(const vector<int>& a) {
    int n = a.size();
    // clear_[i][j]: cricketers i .. j-1 can all leave
    vector<vector<char>> clear_(n + 1, vector<char>(n + 1, 0));
    for (int i = 0; i <= n; i++) clear_[i][i] = 1;
    for (int i = n - 2; i >= 0; i--) {
        for (int end = i + 2; end <= n; end += 2) {
            for (int k = i + 1; k < end; k += 2) {
                if (abs(a[i] - a[k]) <= 1 && clear_[i + 1][k] && clear_[k + 1][end]) {
                    clear_[i][end] = 1;
                    break;
                }
            }
        }
    }
    vector<int> left(n + 1, 0);
    for (int end = 1; end <= n; end++) {
        int low = left[end - 1] + 1;
        for (int start = end - 2; start >= 0; start -= 2)
            if (clear_[start][end]) low = std::min(low, left[start]);
        left[end] = low;  // viz: prefix
    }
    return left[n];
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestLeft(a) << '\n';
    return 0;
}
