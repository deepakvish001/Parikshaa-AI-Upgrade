#include <bits/stdc++.h>
using namespace std;

const int OFFSET = 1000;  // value x lives in box x + OFFSET

// Return an array cnt with 2001 boxes, where cnt[x + OFFSET] is how many times x appears.
vector<int> countWithOffset(const vector<int>& a) {
    vector<int> cnt(2 * OFFSET + 1, 0);
    // TODO: your code here
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> cnt = countWithOffset(a);
    string out;
    // Box b holds the value b - OFFSET.
    for (int b = 0; b < (int)cnt.size(); b++) {
        if (cnt[b] > 0) {
            int value = b - OFFSET;
            out += to_string(value) + " " + to_string(cnt[b]) + "\n";
        }
    }
    cout << out;
    return 0;
}
