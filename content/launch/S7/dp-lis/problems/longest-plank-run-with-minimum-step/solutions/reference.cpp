#include <bits/stdc++.h>
using namespace std;

// The largest number of planks in a rail.
int longestRun(int n, int d, const vector<int>& len) {
    vector<int> ends;
    for (int x : len) {
        int k = upper_bound(ends.begin(), ends.end(), x - d) - ends.begin();
        if (k == (int)ends.size()) ends.push_back(x);  // viz: longer
        else if (x < ends[k]) ends[k] = x;             // viz: lower
    }
    return ends.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> len(n);
    for (int& x : len) cin >> x;
    cout << longestRun(n, d, len) << '\n';
    return 0;
}
