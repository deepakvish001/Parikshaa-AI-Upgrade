#include <bits/stdc++.h>
using namespace std;

// Put ", " before every value except the first one, so nothing comes after the last.
string joinWithCommas(const vector<int>& values) {
    string r;
    for (int i = 0; i < (int)values.size(); i++) {
        if (i > 0) r += ", ";
        r += to_string(values[i]);  // viz: add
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
    string out;
    string answer = joinWithCommas(values);
    out += answer;  // viz: print
    out += '\n';
    cout << out;
    return 0;
}
