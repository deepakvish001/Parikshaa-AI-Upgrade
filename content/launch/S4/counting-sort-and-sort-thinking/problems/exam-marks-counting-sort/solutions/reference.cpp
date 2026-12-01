#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int i = 0; i < n; i++) cin >> marks[i];
    // Marks are 0..100, so 101 boxes: cnt[v] = how many students got mark v.
    vector<int> cnt(101, 0);
    vector<int> out;
    out.reserve(n);
    for (int x : marks) {
        cnt[x]++;  // viz: count
    }
    // Walk the boxes from 0 up and write each mark as many times as it was counted.
    for (int v = 0; v <= 100; v++) {
        if (cnt[v] > 0) {
            out.insert(out.end(), cnt[v], v);  // viz: emit
        }
    }
    string s;
    s.reserve(4 * n);
    for (int i = 0; i < n; i++) {
        if (i > 0) s += ' ';
        s += to_string(out[i]);
    }
    s += '\n';
    cout << s;
    return 0;
}
