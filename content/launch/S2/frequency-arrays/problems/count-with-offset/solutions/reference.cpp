#include <bits/stdc++.h>
using namespace std;

const int OFFSET = 1000;  // value x lives in box x + OFFSET: -1000 -> box 0, 1000 -> box 2000

vector<int> countWithOffset(const vector<int>& a) {
    vector<int> cnt(2 * OFFSET + 1, 0);
    for (int i = 0; i < (int)a.size(); i++) {
        int x = a[i];
        cnt[x + OFFSET]++;  // viz: count
    }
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
    // Walk the boxes from 0 up, so the values come out from smallest to largest.
    // Box b holds the value b - OFFSET: take the offset back off before printing.
    for (int b = 0; b < (int)cnt.size(); b++) {
        if (cnt[b] > 0) {
            int value = b - OFFSET;
            out += to_string(value) + " " + to_string(cnt[b]) + "\n";  // viz: print
        }
    }
    cout << out;
    return 0;
}
