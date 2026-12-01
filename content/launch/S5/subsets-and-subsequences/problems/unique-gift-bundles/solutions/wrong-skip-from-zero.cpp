#include <bits/stdc++.h>
using namespace std;

// Wrong: the duplicate check is "i > 0" instead of "i > start". It also skips the first
// copy of a price at a deeper level, the one that follows an equal price already in cur.
// So bundles with a repeated price, like 1 1 3, are never built.
void buildBundles(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
    if (left == 0) {
        string line;
        for (size_t j = 0; j < cur.size(); j++) {
            if (j) line += ' ';
            line += to_string(cur[j]);
        }
        out.push_back(line);
        return;
    }
    for (int i = start; i < (int)a.size(); i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        if (a[i] > left) break;
        cur.push_back(a[i]);
        buildBundles(a, i + 1, left - a[i], cur, out);
        cur.pop_back();
    }
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<int> cur;
    vector<string> out;
    buildBundles(a, 0, k, cur, out);
    for (const string& line : out) cout << line << '\n';
    cout << out.size() << '\n';
    return 0;
}
