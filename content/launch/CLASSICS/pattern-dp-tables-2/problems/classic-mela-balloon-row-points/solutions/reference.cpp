#include <bits/stdc++.h>
using namespace std;

int colourOf[101], sizeOf[101], memo[101][101][101];

int solve(int l, int r, int k) {
    if (l > r) return 0;
    int& cell = memo[l][r][k];
    if (cell) return cell;
    int total = sizeOf[l] + k;
    int best = total * total + solve(l + 1, r, 0);
    for (int m = l + 2; m <= r; m++) {
        if (colourOf[m] == colourOf[l]) best = max(best, solve(l + 1, m - 1, 0) + solve(m, r, total));
    }
    cell = best;  // viz: stretch
    return cell;
}

// Return the largest total points.
int maxPoints(const vector<int>& colour) {
    int runs = 0;
    for (int c : colour) {
        if (runs && colourOf[runs - 1] == c) {
            sizeOf[runs - 1]++;
        } else {
            colourOf[runs] = c;
            sizeOf[runs] = 1;
            runs++;
        }
    }
    return solve(0, runs - 1, 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> colour(n);
    for (auto& c : colour) cin >> c;
    cout << maxPoints(colour) << '\n';
    return 0;
}
