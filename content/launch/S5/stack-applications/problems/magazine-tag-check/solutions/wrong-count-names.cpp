#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps a count of open tags per name instead of a stack. A closing tag only checks
// that SOME tag of its name is open, not that it is the newest one, so crossing tags like
// "<a> <b> </a> </b>" pass as OK.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int m;
        cin >> m;
        vector<string> toks(m);
        for (auto& s : toks) cin >> s;
        map<string, int> open;
        int total = 0, depth = 0;
        string ans;
        for (int k = 0; k < m && ans.empty(); k++) {
            const string& tok = toks[k];
            if (tok[1] != '/') {
                open[tok.substr(1, tok.size() - 2)]++;
                total++;
                depth = max(depth, total);
            } else {
                string name = tok.substr(2, tok.size() - 3);
                if (open[name] == 0) ans = "BAD " + to_string(k + 1);
                else { open[name]--; total--; }
            }
        }
        if (ans.empty()) ans = total > 0 ? "BAD " + to_string(m + 1) : "OK " + to_string(depth);
        cout << ans << '\n';
    }
    return 0;
}
