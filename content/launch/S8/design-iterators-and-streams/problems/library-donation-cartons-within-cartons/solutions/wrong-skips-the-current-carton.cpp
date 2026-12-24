#include <bits/stdc++.h>
using namespace std;

// rows[j] is the row of carton j; rows[0] is not used.
struct CartonReader {
    const vector<vector<int>>& rows;
    vector<pair<int, int>> open;
    CartonReader(const vector<vector<int>>& r) : rows(r), open{{1, 0}} {}
    bool hasNext() {
        while (!open.empty()) {
            int carton = open.back().first;
            int at = open.back().second;
            if (at == (int)rows[carton].size()) {
                open.pop_back();  // viz: close
            } else if (rows[carton][at] < 0) {
                open.back().second++;
                open.push_back({-rows[carton][at], 0});  // viz: open
            } else {
                return true;
            }
        }
        return false;
    }
    int next() {
        if (!hasNext()) return -1;
        int carton = open.back().first;
        return rows[carton][open.back().second++];  // viz: take
    }
    int skip() {
        if (open.empty()) return 0;
        open.pop_back();  // viz: drop
        return 1;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<vector<int>> rows(m + 1);
    for (int i = 1; i <= m; i++) {
        int t;
        cin >> t;
        rows[i].resize(t);
        for (int& x : rows[i]) cin >> x;
    }
    CartonReader reader(rows);
    while (q--) {
        string op;
        cin >> op;
        if (op == "next") cout << reader.next() << '\n';
        else if (op == "skip") cout << reader.skip() << '\n';
        else cout << (reader.hasNext() ? 1 : 0) << '\n';
    }
    return 0;
}
