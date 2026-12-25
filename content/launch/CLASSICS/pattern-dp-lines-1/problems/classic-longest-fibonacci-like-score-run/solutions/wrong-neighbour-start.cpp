#include <bits/stdc++.h>
using namespace std;

int longestSumRun(const vector<int>& scores) {
    int n = scores.size();
    vector<vector<int>> length(n, vector<int>(n, 2));
    int best = 0;
    for (int k = 2; k < n; k++) {
        int i = 0, j = k - 1;
        int target = scores[k];
        while (i < j) {
            int total = scores[i] + scores[j];
            if (total < target) i++;
            else if (total > target) j--;
            else {
                if (length[i][j] == 2 && j != i + 1) { i++; j--; continue; }
                int size = length[j][k] = length[i][j] + 1;
                if (size > best) best = size;
                i++;
                j--;
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> scores(n);
    for (int& x : scores) cin >> x;
    cout << longestSumRun(scores) << '\n';
    return 0;
}
