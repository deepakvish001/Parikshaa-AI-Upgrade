#include <bits/stdc++.h>
using namespace std;

// Bug: cin >> name reads up to the next space, not to the end of the line. "Asha Rao" is read
// as 2 names, "Asha" and "Rao", and the loop stops after n words, in the middle of the list.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<string, vector<string>> groups;
    string name;
    for (int i = 0; i < n; i++) {
        cin >> name;
        groups[name].push_back(name);
    }
    for (auto& [surname, names] : groups) {
        cout << surname << ' ' << names.size() << '\n';
        for (auto& s : names) cout << s << '\n';
    }
    return 0;
}
