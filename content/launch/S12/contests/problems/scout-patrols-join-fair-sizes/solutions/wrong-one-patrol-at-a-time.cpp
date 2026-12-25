#include <bits/stdc++.h>
using namespace std;

// a is the row of patrol sizes. Return {fewest patrols, largest possible patrol}.
pair<int, long long> fewestPatrols(const vector<long long>& a) {
    int n = a.size();
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
    vector<vector<char>> can(n, vector<char>(n, 0));
    long long largest = *max_element(a.begin(), a.end());
    for (int i = n - 1; i >= 0; i--) {
        can[i][i] = 1;
        for (int j = i + 1; j < n; j++) {
            long long whole = total[j + 1] - total[i];
            int k = lower_bound(total.begin(), total.end(), total[i] + (whole + 2) / 3) - total.begin() - 1;
            for (; k < j && 3 * (total[k + 1] - total[i]) <= 2 * whole; k++) {
                if (can[i][k] && can[k + 1][j] && (k == i || k + 1 == j)) {
                    can[i][j] = 1;  // viz: join
                    largest = std::max(largest, whole);
                    break;
                }
            }
        }
    }
    vector<int> best(n + 1, n + 1);
    best[0] = 0;
    for (int j = 0; j < n; j++)
        for (int i = 0; i <= j; i++)
            if (can[i][j]) best[j + 1] = std::min(best[j + 1], best[i] + 1);
    return {best[n], largest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    auto [patrols, largest] = fewestPatrols(a);
    cout << patrols << ' ' << largest << '\n';
    return 0;
}
