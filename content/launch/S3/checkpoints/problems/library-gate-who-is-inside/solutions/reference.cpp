#include <bits/stdc++.h>
using namespace std;

vector<string> stillInside(int n, const vector<string>& names) {
    set<string> inside;
    for (int i = 0; i < n; i++) {
        if (inside.count(names[i])) {
            inside.erase(names[i]);  // viz: out
        } else {
            inside.insert(names[i]);  // viz: in
        }
    }
    return vector<string>(inside.begin(), inside.end());
}

int main() {
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto& name : names) cin >> name;
    vector<string> inside = stillInside(n, names);
    cout << inside.size() << '\n';
    for (size_t i = 0; i < inside.size(); i++) cout << (i ? " " : "") << inside[i];
    if (!inside.empty()) cout << '\n';
    return 0;
}
