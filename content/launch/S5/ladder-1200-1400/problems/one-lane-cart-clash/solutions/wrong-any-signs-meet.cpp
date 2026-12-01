#include <bits/stdc++.h>
using namespace std;

// Wrong: treats ANY two neighbours with different directions as a clash. A west cart
// followed by an east cart drive apart and never meet, but this code makes them fight.
int main() {
    int n;
    cin >> n;
    vector<int> st;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        bool alive = true;
        while (alive && !st.empty() && ((st.back() > 0) != (v > 0))) {
            int a = abs(st.back()), b = abs(v);
            if (a < b) st.pop_back();
            else if (a == b) { st.pop_back(); alive = false; }
            else alive = false;
        }
        if (alive) st.push_back(v);
    }
    cout << st.size() << "\n";
    for (size_t i = 0; i < st.size(); i++) cout << (i ? " " : "") << st[i];
    if (!st.empty()) cout << "\n";
    return 0;
}
