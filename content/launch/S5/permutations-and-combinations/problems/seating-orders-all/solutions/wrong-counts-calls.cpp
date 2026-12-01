#include <bits/stdc++.h>
using namespace std;

int calls = 0;

void seatAll(const vector<string>& names, vector<bool>& used, vector<int>& cur, string& lines) {
    // Wrong: counts every call, not only the finished orders (the leaves),
    // so the last line is the size of the whole tree, not n!.
    calls++;
    int n = names.size();
    if ((int)cur.size() == n) {
        for (int k = 0; k < n; k++) {
            if (k > 0) lines += ' ';
            lines += names[cur[k]];
        }
        lines += '\n';
        return;
    }
    for (int g = 0; g < n; g++) {
        if (used[g]) continue;
        used[g] = true;
        cur.push_back(g);
        seatAll(names, used, cur, lines);
        cur.pop_back();
        used[g] = false;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto& s : names) cin >> s;
    vector<bool> used(n, false);
    vector<int> cur;
    string lines;
    seatAll(names, used, cur, lines);
    lines += to_string(calls) + "\n";
    cout << lines;
    return 0;
}
