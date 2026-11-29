#include <bits/stdc++.h>
using namespace std;

struct RunInfo {
    int length;
    int value;
};

// Return the length of the longest block of equal neighbours, and its value.
// On a tie, use the block that comes first.
RunInfo longestSameRun(const vector<int>& a) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    RunInfo r = longestSameRun(a);
    cout << r.length << ' ' << r.value << '\n';
    return 0;
}
