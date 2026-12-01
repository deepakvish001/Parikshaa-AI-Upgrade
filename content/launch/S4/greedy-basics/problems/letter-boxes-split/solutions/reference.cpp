#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // last[c] = the last position where letter c appears
    int last[26] = {0};
    for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
    vector<int> sizes;
    int start = 0;   // where the current part begins
    int reach = 0;   // the current part must go at least up to here
    for (int i = 0; i < n; i++) {
        reach = max(reach, last[s[i] - 'a']);   // viz: reach
        if (i == reach) {
            // no letter of s[start..i] appears after i: cut here
            sizes.push_back(reach - start + 1);   // viz: cut
            start = i + 1;
        }
    }
    string out = to_string(sizes.size()) + "\n";
    for (size_t k = 0; k < sizes.size(); k++) {
        if (k) out += ' ';
        out += to_string(sizes[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
