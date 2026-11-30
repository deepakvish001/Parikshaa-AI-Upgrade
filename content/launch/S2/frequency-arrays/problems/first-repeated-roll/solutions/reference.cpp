#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000000;
int cnt[MAXV + 1];  // big array: global, starts at 0, and box MAXV exists

// Walk the scans in order. The first roll whose box reaches 2 is scanned for the
// second time before any other roll is, so it is the answer.
int firstRepeated(const vector<int>& rolls) {
    for (int i = 0; i < (int)rolls.size(); i++) {
        int x = rolls[i];
        cnt[x]++;
        int times = cnt[x];  // viz: scan
        if (times == 2) {
            return x;  // viz: found
        }
    }
    return -1;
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
