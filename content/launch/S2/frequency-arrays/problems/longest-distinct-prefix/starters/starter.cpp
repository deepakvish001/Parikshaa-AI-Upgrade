#include <bits/stdc++.h>
using namespace std;

// Return the length of the longest prefix of a (starting at a[0]) with no repeated value.
int longestDistinctPrefix(const vector<int>& a) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestDistinctPrefix(a) << '\n';
    return 0;
}
