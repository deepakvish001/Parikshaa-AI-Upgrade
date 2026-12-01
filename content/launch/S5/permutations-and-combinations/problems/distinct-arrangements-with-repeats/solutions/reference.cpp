#include <bits/stdc++.h>
using namespace std;

// a is the sorted string of tiles. Adds to out every distinct way to finish cur
// with the unused tiles, in dictionary order. used, cur and out are shared (by reference).
void buildArrangements(const string& a, vector<bool>& used, string& cur, vector<string>& out) {
    int n = a.size();
    if ((int)cur.size() == n) {
        out.push_back(cur);  // viz: found
        return;
    }
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) {
            continue;  // viz: skip
        }
        used[i] = true;
        cur.push_back(a[i]);
        buildArrangements(a, used, cur, out);
        cur.pop_back();
        used[i] = false;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    sort(s.begin(), s.end());
    vector<bool> used(s.size(), false);
    string cur;
    vector<string> out;
    buildArrangements(s, used, cur, out);
    string res;
    for (const string& w : out) {
        res += w;
        res += '\n';
    }
    res += to_string(out.size());
    res += '\n';
    cout << res;
    return 0;
}
