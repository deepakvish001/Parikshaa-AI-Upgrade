#include <bits/stdc++.h>
using namespace std;

// k copies of w, with '-' before every copy except the first.
string repeatPattern(const string& w, int k) {
    string r;
    for (int j = 0; j < k; j++) {
        if (j > 0) r += '-';
        r += w;  // viz: copy
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        int k;
        cin >> w >> k;
        string answer = repeatPattern(w, k);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
