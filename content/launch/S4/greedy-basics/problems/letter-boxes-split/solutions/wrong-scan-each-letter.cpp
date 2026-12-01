#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every position it walks the rest of the string to find where
// that letter appears for the last time. That is O(n^2), about 1.25 * 10^11 steps for 5 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    vector<int> sizes;
    int start = 0, reach = 0;
    for (int i = 0; i < n; i++) {
        int lastPos = i;
        for (int j = i + 1; j < n; j++)
            if (s[j] == s[i]) lastPos = j;
        reach = max(reach, lastPos);
        if (i == reach) {
            sizes.push_back(reach - start + 1);
            start = i + 1;
        }
    }
    cout << sizes.size() << "\n";
    for (size_t k = 0; k < sizes.size(); k++) cout << (k ? " " : "") << sizes[k];
    cout << "\n";
    return 0;
}
