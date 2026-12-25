#include <bits/stdc++.h>
using namespace std;

// notes holds 0 and 1. Return the parent of spot 1, spot 2, ...
vector<int> spotParents(const vector<int>& notes) {
    vector<int> parent, waiting{0};
    for (int x : notes) {
        int owner = waiting.back();
        waiting.pop_back();
        if (x == 1) {
            parent.push_back(owner);
            int spot = parent.size();
            waiting.push_back(spot);
            waiting.push_back(spot);  // viz: new
        }
    }
    return parent;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> notes(m);
    for (int& x : notes) cin >> x;
    vector<int> parent = spotParents(notes);
    for (size_t i = 0; i < parent.size(); i++) cout << (i ? " " : "") << parent[i];
    cout << '\n';
    return 0;
}
