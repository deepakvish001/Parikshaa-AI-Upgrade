#include <bits/stdc++.h>
using namespace std;

// Return the letter of the longest run of one letter in w, a space, and the run's length,
// like "f 2". If two runs are equally long, use the one that comes first.
string longestRun(const string& w) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        out += longestRun(w);
        out += '\n';
    }
    cout << out;
    return 0;
}
