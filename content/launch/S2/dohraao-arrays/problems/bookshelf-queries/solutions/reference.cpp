#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, q;
    cin >> s >> q;
    // One growing list per shelf. Shelf i lives in shelves[i]; box 0 is never used.
    vector<vector<long long>> shelves(s + 1);
    string out;
    for (int k = 0; k < q; k++) {
        string kind;
        int i;
        cin >> kind >> i;
        if (kind == "add") {
            long long x;
            cin >> x;
            shelves[i].push_back(x);  // viz: add
        } else if (kind == "take") {
            if (!shelves[i].empty()) {
                out += to_string(shelves[i].back()) + "\n";  // viz: take
                shelves[i].pop_back();
            } else {
                out += "EMPTY\n";  // viz: empty
            }
        } else {
            out += to_string(shelves[i].size()) + "\n";  // viz: count
        }
    }
    cout << out;
    return 0;
}
