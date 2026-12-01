#include <bits/stdc++.h>
using namespace std;

// Bug: cin >> n leaves the line break of line 1 in the input. The first getline reads the rest
// of line 1, which is empty, so "name 1" is "" and the real last name is never read.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<string, vector<string>> groups;
    string name;
    for (int i = 0; i < n; i++) {
        getline(cin, name);
        size_t sp = name.rfind(' ');
        string surname = (sp == string::npos) ? name : name.substr(sp + 1);
        groups[surname].push_back(name);
    }
    for (auto& [surname, names] : groups) {
        cout << surname << ' ' << names.size() << '\n';
        for (auto& s : names) cout << s << '\n';
    }
    return 0;
}
