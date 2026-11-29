#include <bits/stdc++.h>
using namespace std;

// Wrong: puts '-' before EVERY copy, the first one too, so each line starts with a dash.
string repeatPattern(const string& w, int k) {
    string r;
    for (int j = 0; j < k; j++) {
        r += '-';
        r += w;
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string w;
        int k;
        cin >> w >> k;
        cout << repeatPattern(w, k) << '\n';
    }
    return 0;
}
