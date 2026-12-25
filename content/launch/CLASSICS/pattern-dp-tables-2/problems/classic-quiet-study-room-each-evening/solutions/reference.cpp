#include <bits/stdc++.h>
using namespace std;

// noise[i][j] is the noise of room j on evening i. Return the smallest total.
long long leastNoise(const vector<vector<int>>& noise) {
    long long best = 0, second = 0;
    int room = -1;
    for (const auto& row : noise) {
        long long low = LLONG_MAX, low2 = LLONG_MAX;
        int at = -1;
        for (int j = 0; j < (int)row.size(); j++) {
            long long total = row[j] + (j == room ? second : best);  // viz: seat
            if (total < low) {
                low2 = low;
                low = total;
                at = j;
            } else if (total < low2) {
                low2 = total;
            }
        }
        best = low;
        second = low2;
        room = at;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> noise(n, vector<int>(m));
    for (auto& row : noise)
        for (int& value : row) cin >> value;
    cout << leastNoise(noise) << '\n';
    return 0;
}
