#include <bits/stdc++.h>
using namespace std;

void collectSubsequences(const string& s, int i, string& cur, set<string>& found) {
    // Base case: every letter is decided; cur spells one subsequence.
    if (i == (int)s.size()) {
        if (!cur.empty()) {  // the empty subsequence is not wanted
            found.insert(cur);  // a set keeps one copy of each word, already in dictionary order
            int size = found.size();  // viz: leaf
            (void)size;
        }
        return;
    }
    // Skip s[i], then take it. cur is passed by reference (&): one string for the whole search.
    collectSubsequences(s, i + 1, cur, found);
    cur.push_back(s[i]);
    collectSubsequences(s, i + 1, cur, found);
    // Backtrack: undo the take.
    cur.pop_back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    set<string> found;
    string cur;
    collectSubsequences(s, 0, cur, found);
    // std::set<string> is ordered with <, which is dictionary order.
    vector<string> order(found.begin(), found.end());  // viz: sorted
    string out;
    for (const string& w : order) out += w + "\n";
    out += to_string(order.size()) + "\n";
    cout << out;
    return 0;
}
