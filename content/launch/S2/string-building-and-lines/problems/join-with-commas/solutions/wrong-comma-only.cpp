#include <bits/stdc++.h>
using namespace std;

// Wrong: puts only "," between values and forgets the space after it.
string joinWithCommas(const vector<int>& values) {
    string r;
    for (int i = 0; i < (int)values.size(); i++) {
        if (i > 0) r += ",";
        r += to_string(values[i]);
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> values(n);
    for (int i = 0; i < n; i++) cin >> values[i];
    cout << joinWithCommas(values) << '\n';
    return 0;
}
