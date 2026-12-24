#include <bits/stdc++.h>
using namespace std;

vector<int> throughEach(const string& s) {
    int n = s.size();
    vector<vector<int>> inside(n + 1, vector<int>(n + 1, 0)), outside(n + 1, vector<int>(n + 1, 0));
    for (int i = n - 1; i >= 0; i--) {
        inside[i][i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (s[i] == s[j]) inside[i][j] = inside[i + 1][j - 1] + 2;
            else inside[i][j] = max(inside[i + 1][j], inside[i][j - 1]);
        }
    }
    for (int i = 1; i < n; i++) {
        for (int j = n - 2; j >= i; j--) {
            if (s[i - 1] == s[j + 1]) outside[i][j] = outside[i - 1][j + 1] + 1;
            else outside[i][j] = max(outside[i - 1][j], outside[i][j + 1]);
        }
    }
    vector<int> best(n);
    for (int p = 0; p < n; p++) best[p] = 2 * outside[p][p] + 1;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (s[i] != s[j]) continue;
            int total = 2 * outside[i][j] + 2 + (j > i + 1 ? inside[i + 1][j - 1] : 0);
            best[i] = max(best[i], total);
            best[j] = max(best[j], total);
        }
        int ready = best[i];  // viz: bead
        (void)ready;
    }
    return best;
}

int main() {
    string s;
    cin >> s;
    vector<int> best = throughEach(s);
    for (size_t i = 0; i < best.size(); i++) cout << (i ? " " : "") << best[i];
    cout << '\n';
    return 0;
}
