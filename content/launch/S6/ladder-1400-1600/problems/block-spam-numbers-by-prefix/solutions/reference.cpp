#include <bits/stdc++.h>
using namespace std;

// Return the fewest rules, or -1.
int fewestRules(const vector<string>& spam, const vector<string>& good, int m) {
    unordered_set<string> taken, rules;
    for (const string& number : good) {
        for (int length = 1; length <= (int)number.size(); length++) taken.insert(number.substr(0, length));
    }
    for (const string& number : spam) {
        int length = m;
        while (length <= (int)number.size() && taken.count(number.substr(0, length))) length++;
        if (length > (int)number.size()) return -1;
        rules.insert(number.substr(0, length));  // viz: spam
    }
    return rules.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int b, g, m;
    cin >> b >> g >> m;
    vector<string> spam(b), good(g);
    for (auto& s : spam) cin >> s;
    for (auto& s : good) cin >> s;
    cout << fewestRules(spam, good, m) << '\n';
    return 0;
}
