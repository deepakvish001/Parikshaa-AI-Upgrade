#include <bits/stdc++.h>
using namespace std;

// Return true if text can be cut into words of the list.
bool canSplit(const string& text, const vector<string>& words) {
    set<string> known(words.begin(), words.end());
    int n = text.size();
    vector<char> ok(n + 1, 0);
    ok[0] = 1;
    for (int end = 1; end <= n; end++) {
        for (int len = 1; len <= end && len <= 20; len++) {
            if (ok[end - len] && known.count(text.substr(end - len, len))) {
                ok[end] = 1;  // viz: cut
                break;
            }
        }
    }
    return ok[n];
}

int main() {
    string text;
    int k;
    cin >> text >> k;
    vector<string> words(k);
    for (auto& w : words) cin >> w;
    cout << (canSplit(text, words) ? "yes" : "no") << '\n';
    return 0;
}
