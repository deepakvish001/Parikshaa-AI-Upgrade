#include <bits/stdc++.h>
using namespace std;

// Each mirror pair (i, n - 1 - i) with i < n - 1 - i is looked at once. A pair whose two
// letters differ needs exactly one change; a pair that matches needs none.
int countChanges(const string& w) {
    int changes = 0;
    int i = 0, j = (int)w.size() - 1;
    while (i < j) {
        if (w[i] != w[j]) changes++;
        i++;
        j--;
    }
    return changes;
}

// The same walk, but now we repair each differing pair: the bigger letter becomes the
// smaller one. That is one change per pair, and the smaller letter keeps the word as small
// as possible in dictionary order. The middle letter of an odd word is never touched.
string fixWord(const string& w) {
    string s = w;
    int i = 0, j = (int)s.size() - 1;
    while (i < j) {
        if (s[i] != s[j]) {
            char small = min(s[i], s[j]);
            s[i] = small;
            s[j] = small;  // viz: fix
        }
        i++;
        j--;
    }
    return s;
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
        string answer = to_string(countChanges(w)) + " " + fixWord(w);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
