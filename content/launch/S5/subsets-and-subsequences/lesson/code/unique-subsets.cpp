#include <bits/stdc++.h>
using namespace std;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Plain pick/not-pick: it makes repeats when a has equal values.
void naive(const vector<int>& a, int i, vector<int>& cur, vector<vector<int>>& out) {
    if (i == (int)a.size()) { out.push_back(cur); return; }
    cur.push_back(a[i]);
    naive(a, i + 1, cur, out);
    cur.pop_back();
    naive(a, i + 1, cur, out);
}

// Loop form: each call chooses the NEXT item to add, from start onwards.
void uniqueSubsets(const vector<int>& a, int start, vector<int>& cur, vector<vector<int>>& out) {
    out.push_back(cur);                                // every node is a subset
    for (int i = start; i < (int)a.size(); i++) {
        if (i > start && a[i] == a[i - 1]) continue;   // same value at this level: skip
        cur.push_back(a[i]);
        uniqueSubsets(a, i + 1, cur, out);
        cur.pop_back();
    }
}

int main() {
    vector<int> a = {2, 1, 2};
    sort(a.begin(), a.end());                          // equal values side by side: 1 2 2
    vector<int> cur;
    vector<vector<int>> rep, uni;
    naive(a, 0, cur, rep);
    uniqueSubsets(a, 0, cur, uni);
    cout << "naive (" << rep.size() << "):";
    for (auto& s : rep) cout << " " << show(s);
    cout << "\nunique (" << uni.size() << "):";
    for (auto& s : uni) cout << " " << show(s);
    cout << "\n";
    return 0;
}
