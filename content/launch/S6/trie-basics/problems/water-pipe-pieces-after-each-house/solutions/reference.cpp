#include <bits/stdc++.h>
using namespace std;

vector<int> pipePieces(const vector<char>& kinds, const vector<string>& ways) {
    vector<array<int, 26>> nxt(1);
    vector<int> used(1, 0);
    vector<int> totals;
    int pieces = 0;
    for (size_t i = 0; i < ways.size(); i++) {
        int node = 0;
        for (char ch : ways[i]) {
            int c = ch - 'a';
            if (nxt[node][c] == 0) {
                nxt[node][c] = nxt.size();
                nxt.push_back({});
                used.push_back(0);
            }
            node = nxt[node][c];
            if (kinds[i] == '+') {
                if (++used[node] == 1) pieces++;
            } else {
                if (--used[node] == 0) pieces--;
            }
        }
        totals.push_back(pieces);  // viz: change
    }
    return totals;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<char> kinds(q);
    vector<string> ways(q);
    for (int i = 0; i < q; i++) cin >> kinds[i] >> ways[i];
    for (int x : pipePieces(kinds, ways)) cout << x << '\n';
    return 0;
}
