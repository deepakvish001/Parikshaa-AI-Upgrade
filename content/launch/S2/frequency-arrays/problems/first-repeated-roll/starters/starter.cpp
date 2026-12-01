#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000000;
int cnt[MAXV + 1];  // big array: global, starts at 0

// Return the first roll number (in scan order) that is scanned for the second time,
// or -1 if no roll number is scanned twice.
int firstRepeated(const vector<int>& rolls) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> rolls(n);
    for (int i = 0; i < n; i++) cin >> rolls[i];
    cout << firstRepeated(rolls) << '\n';
    return 0;
}
