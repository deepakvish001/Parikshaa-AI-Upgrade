#include <bits/stdc++.h>
using namespace std;

// cin >> n stops right after the digits, so the line break of line 1 is still waiting. ignore()
// throws it away; after that, every getline returns 1 full name, spaces and all.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    map<string, vector<string>> groups;  // surname -> full names in input order; a map keeps keys sorted
    string name;
    for (int i = 0; i < n; i++) {
        getline(cin, name);
        size_t sp = name.rfind(' ');
        string surname = (sp == string::npos) ? name : name.substr(sp + 1);
        groups[surname].push_back(name);                                       // viz: add
    }
    for (auto& [surname, names] : groups) {
        cout << surname << ' ' << names.size() << '\n';                        // viz: head
        for (auto& s : names) cout << s << '\n';
    }
    return 0;
}
