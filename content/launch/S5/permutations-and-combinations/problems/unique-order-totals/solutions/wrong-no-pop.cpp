#include <bits/stdc++.h>
using namespace std;

// Wrong: pushes a[i] before the call but never pops it after. The item stays in cur, so
// every later order still carries the items of the earlier branches and the lines are wrong.
void buildOrders(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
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
        if (i > start && a[i] == a[i - 1]) continue;
        if (a[i] > left) break;
        cur.push_back(a[i]);
        buildOrders(a, i + 1, left - a[i], cur, out);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<int> cur;
    vector<string> out;
    buildOrders(a, 0, k, cur, out);
    string res;
    for (const string& line : out) {
        res += line;
        res += '\n';
    }
    res += to_string(out.size());
    res += '\n';
    cout << res;
    return 0;
}
