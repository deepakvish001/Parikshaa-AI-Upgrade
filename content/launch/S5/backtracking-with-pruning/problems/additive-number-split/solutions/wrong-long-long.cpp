#include <bits/stdc++.h>
using namespace std;

// BUG: keeps the numbers in long long. stoll throws out_of_range for a number above
// 9223372036854775807 (any number with 20 digits, many with 19), so the program crashes.
bool follows(long long a, long long b, int pos, const string& s, vector<string>& parts) {
    string c = to_string(a + b);
    if (s.compare(pos, c.size(), c) != 0) return false;
    parts.push_back(c);
    if (pos + (int)c.size() == (int)s.size()) return true;
    if (follows(b, a + b, pos + c.size(), s, parts)) return true;
    parts.pop_back();
    return false;
}

vector<string> findSplit(const string& s) {
    int n = s.size();
    for (int l1 = 1; l1 < n; l1++) {
        if (l1 > 1 && s[0] == '0') break;
        for (int l2 = 1; l2 < n - l1; l2++) {
            if (max(l1, l2) > n - l1 - l2) break;
            if (l2 > 1 && s[l1] == '0') break;
            vector<string> parts = {s.substr(0, l1), s.substr(l1, l2)};
            if (follows(stoll(parts[0]), stoll(parts[1]), l1 + l2, s, parts)) return parts;
        }
    }
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        vector<string> parts = findSplit(s);
        if (parts.empty()) {
            out += "NO\n";
        } else {
            out += "YES\n";
            for (size_t i = 0; i < parts.size(); i++) {
                if (i) out += '+';
                out += parts[i];
            }
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
