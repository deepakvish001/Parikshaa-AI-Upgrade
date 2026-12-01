#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // bal = (L steps) - (R steps) in the current piece. A piece is balanced exactly when bal is 0.
    int bal = 0, start = 0;
    vector<int> sizes;
    for (int i = 0; i < n; i++) {
        bal += (s[i] == 'L') ? 1 : -1;  // viz: step
        if (bal == 0) {
            // Cut right after position i: the piece s[start..i] has as many L as R.
            sizes.push_back(i - start + 1);
            start = i + 1;  // viz: cut
        }
    }
    string out = to_string(sizes.size()) + "\n";
    for (size_t j = 0; j < sizes.size(); j++) {
        if (j) out += ' ';
        out += to_string(sizes[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
