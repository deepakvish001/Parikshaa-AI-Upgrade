#include <bits/stdc++.h>
using namespace std;

unordered_map<string, string> above;
unordered_set<string> failed;

bool build(const string& row);

bool place(const string& row, int i, string& higher) {
    if (i + 1 == (int)row.size()) return build(string(higher));
    auto it = above.find(row.substr(i, 2));
    if (it == above.end()) return false;
    for (char block : it->second.substr(0, 1)) {
        higher.push_back(block);
        bool ok = place(row, i + 1, higher);  // viz: place
        higher.pop_back();
        if (ok) return true;
    }
    return false;
}

bool build(const string& row) {
    if (row.size() == 1) return true;
    if (failed.count(row)) return false;
    string higher;
    if (place(row, 0, higher)) return true;
    failed.insert(row);
    return false;
}

// rules are strings "xyz". Return true if a top of one block can be reached.
bool canTop(const string& bottom, const vector<string>& rules) {
    for (const string& rule : rules) above[rule.substr(0, 2)].push_back(rule[2]);
    return build(bottom);
}

int main() {
    string bottom;
    int m;
    cin >> bottom >> m;
    vector<string> rules(m);
    for (auto& rule : rules) cin >> rule;
    cout << (canTop(bottom, rules) ? "YES" : "NO") << '\n';
    return 0;
}
