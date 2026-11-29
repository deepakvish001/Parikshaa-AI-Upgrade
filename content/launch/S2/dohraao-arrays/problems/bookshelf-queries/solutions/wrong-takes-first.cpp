#include <bits/stdc++.h>
using namespace std;

// Wrong: take removes the first book of the shelf (the oldest one) instead of the last one.
int main() {
    int s, q;
    cin >> s >> q;
    vector<vector<long long>> shelves(s + 1);
    for (int k = 0; k < q; k++) {
        string kind;
        int i;
        cin >> kind >> i;
        if (kind == "add") {
            long long x;
            cin >> x;
            shelves[i].push_back(x);
        } else if (kind == "take") {
            if (shelves[i].empty()) {
                cout << "EMPTY\n";
            } else {
                cout << shelves[i].front() << '\n';
                shelves[i].erase(shelves[i].begin());
            }
        } else {
            cout << shelves[i].size() << '\n';
        }
    }
    return 0;
}
