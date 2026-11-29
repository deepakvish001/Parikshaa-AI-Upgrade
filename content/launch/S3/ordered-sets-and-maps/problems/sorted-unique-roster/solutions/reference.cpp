#include <bits/stdc++.h>
using namespace std;

// std::set<string> keeps each name once and always in sorted order (a balanced tree inside).
// insert and erase are O(log n); a for loop over the set visits the names from smallest to
// largest. erase(name) of a missing name simply returns 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    set<string> roster;
    string out;
    for (int k = 0; k < q; k++) {
        string op, name;
        cin >> op;
        if (op == "show") {
            string line;
            for (const string& s : roster) {
                if (!line.empty()) line += ' ';
                line += s;
            }
            if (line.empty()) line = "EMPTY";
            out += line + '\n';                                                 // viz: show
            continue;
        }
        cin >> name;
        if (op == "add") {
            roster.insert(name);                                               // viz: add
        } else {
            roster.erase(name);                                                // viz: drop
        }
    }
    cout << out;
    return 0;
}
