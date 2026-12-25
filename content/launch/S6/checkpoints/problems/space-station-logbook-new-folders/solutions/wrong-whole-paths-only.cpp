#include <bits/stdc++.h>
using namespace std;

// Return one count for each path.
vector<int> newFolders(const vector<string>& paths) {
    set<string> made;
    vector<int> out;
    for (const string& path : paths) {
        int made_now = 0;
        for (size_t i = path.size(); i <= path.size(); i++) {
            if (i == path.size() || path[i] == '/') {
                if (made.insert(path.substr(0, i)).second) made_now++;  // viz: create
            }
        }
        out.push_back(made_now);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> paths(n);
    for (auto& p : paths) cin >> p;
    for (int x : newFolders(paths)) cout << x << ' ';
    cout << '\n';
    return 0;
}
