#include <bits/stdc++.h>
using namespace std;

// Correct rules, too slow: the parcel moves 1 place at a time, |s| times. A step
// can be 2147483647, so 1 round alone can take billions of moves.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> kids(n);
    for (int i = 0; i < n; i++) kids[i] = i + 1;
    int idx = 0;
    string out;
    for (int j = 0; j < n - 1; j++) {
        long long s;
        cin >> s;
        int m = kids.size();
        if (s > 0) {
            for (long long t = 0; t < s; t++) idx = (idx + 1 == m) ? 0 : idx + 1;
        } else {
            for (long long t = 0; t < -s; t++) idx = (idx == 0) ? m - 1 : idx - 1;
        }
        out += (j ? " " : "") + to_string(kids[idx]);
        kids.erase(kids.begin() + idx);
        if (idx == (int)kids.size()) idx = 0;
    }
    out += "\n" + to_string(kids[0]) + "\n";
    cout << out;
    return 0;
}
