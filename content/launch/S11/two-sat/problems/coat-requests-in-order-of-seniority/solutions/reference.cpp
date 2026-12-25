#include <bits/stdc++.h>
using namespace std;

struct Coats {
    vector<vector<int>> forced;
    vector<int> colour, trail;
    bool fix(int start) {
        if (colour[start >> 1] >= 0) return colour[start >> 1] == (start & 1);
        colour[start >> 1] = start & 1;
        trail.assign(1, start);
        for (size_t i = 0; i < trail.size(); i++) {
            for (int b : forced[trail[i]]) {
                if (colour[b >> 1] < 0) {
                    colour[b >> 1] = b & 1;
                    trail.push_back(b);
                } else if (colour[b >> 1] != (b & 1)) {
                    for (int x : trail) colour[x >> 1] = -1;
                    return false;
                }
            }
        }
        return true;
    }
};

// rules: pairs of wishes, at least one must come true. Return the string of 1 and 0, or "NO".
string grantRequests(int n, const vector<pair<int, int>>& rules, const vector<int>& requests) {
    Coats c;
    c.forced.assign(2 * n, {});
    c.colour.assign(n, -1);
    for (auto [u, v] : rules) {
        int a = 2 * (abs(u) - 1) + (u < 0), b = 2 * (abs(v) - 1) + (v < 0);
        c.forced[a ^ 1].push_back(b);
        c.forced[b ^ 1].push_back(a);
    }
    string out;
    for (int w : requests) {
        int lit = 2 * (abs(w) - 1) + (w < 0);
        bool granted = c.fix(lit);  // viz: ask
        out += granted ? '1' : '0';
        if (!granted && !c.fix(lit ^ 1)) return "NO";
    }
    for (int i = 0; i < n; i++)
        if (c.colour[i] < 0 && !c.fix(2 * i) && !c.fix(2 * i + 1)) return "NO";
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> requests(q);
    for (int& w : requests) cin >> w;
    cout << grantRequests(n, rules, requests) << '\n';
    return 0;
}
