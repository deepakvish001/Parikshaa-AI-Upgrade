#include <bits/stdc++.h>
using namespace std;

// Return the largest number of boxes.
int mostBoxes(long long d, const vector<int>& w) {
    int n = w.size();
    vector<long long> left(n + 1, 0), right(n + 1, 0);
    for (int i = 0; i < n; i++) {
        left[i + 1] = left[i] + w[i];
        right[i + 1] = right[i] + w[n - 1 - i];
    }
    int best = 0, j = 0;
    for (int i = 0; i <= n; i++) {
        while (j < n && right[j + 1] <= left[i] + d) j++;
        int take = std::min(j, n - i);
        if (right[take] >= left[i] - d) {  // viz: meena
            best = std::max(best, i + take);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << mostBoxes(d, w) << '\n';
    return 0;
}
