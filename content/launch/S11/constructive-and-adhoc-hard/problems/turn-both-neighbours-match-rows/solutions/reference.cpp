#include <bits/stdc++.h>
using namespace std;

static pair<int, int> settle(string row, vector<int>& picks) {
    int first = 0, count = 0;
    auto turn = [&](int i) { row[i] ^= 1; };
    for (int p = 0; p < (int)row.size(); p++) {
        if (row[p] != '0') continue;
        int q = p;
        int top = count ? first + count - 1 : -1;
        while (q - 2 > top) {
            turn(q - 2);
            turn(q);
            picks.push_back(q);  // viz: shift
            q -= 2;
        }
        if (count == 0) {
            first = q;  // viz: keep
            count = 1;
        } else if (q - top == 1) {
            count++;
        } else {
            turn(top);
            turn(q);
            picks.push_back(q);  // viz: cancel
            count--;
        }
    }
    return {count ? first : 0, count};
}

// Fill picks with places (from 1) that turn s into t, or return false if it cannot be done.
bool matchRows(const string& s, const string& t, vector<int>& picks) {
    vector<int> back;
    auto formS = settle(s, picks);
    auto formT = settle(t, back);
    if (formS != formT) return false;
    picks.insert(picks.end(), back.rbegin(), back.rend());
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cases;
    cin >> cases;
    while (cases--) {
        int n;
        string s, t;
        cin >> n >> s >> t;
        vector<int> picks;
        if (!matchRows(s, t, picks)) {
            cout << -1 << '\n';
            continue;
        }
        cout << picks.size();
        for (int p : picks) cout << ' ' << p;
        cout << '\n';
    }
    return 0;
}
