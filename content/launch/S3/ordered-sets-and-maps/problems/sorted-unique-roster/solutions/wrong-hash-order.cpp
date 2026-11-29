#include <bits/stdc++.h>
using namespace std;

// Bug: unordered_set keeps each name once, but its loop order comes from the hash table's
// buckets, not from the names. With 2 or more names the line is usually not sorted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    unordered_set<string> roster;
    string out;
    for (int k = 0; k < q; k++) {
        string op, name;
        cin >> op;
        if (op == "show") {
            if (roster.empty()) out += "EMPTY";
            bool first = true;
            for (const string& s : roster) {
                if (!first) out += ' ';
                out += s;
                first = false;
            }
            out += '\n';
            continue;
        }
        cin >> name;
        if (op == "add") roster.insert(name);
        else roster.erase(name);
    }
    cout << out;
    return 0;
}
