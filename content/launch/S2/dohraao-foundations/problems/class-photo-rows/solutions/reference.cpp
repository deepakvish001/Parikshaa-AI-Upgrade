#include <bits/stdc++.h>
using namespace std;

// Rows start at 0, k, 2k, ...; the last row may have fewer than k students.
vector<int> rowTallest(const vector<int>& heights, int k) {
    int n = heights.size();
    vector<int> result;
    for (int start = 0; start < n; start += k) {
        int best = heights[start];  // viz: start
        for (int j = start + 1; j < min(start + k, n); j++) {
            if (heights[j] > best) {
                best = heights[j];  // viz: taller
            }
        }
        result.push_back(best);  // viz: row
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> heights(n);
    for (int i = 0; i < n; i++) cin >> heights[i];
    vector<int> result = rowTallest(heights, k);
    string out;
    for (int i = 0; i < (int)result.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(result[i]);
    }
    cout << out << '\n';
    return 0;
}
