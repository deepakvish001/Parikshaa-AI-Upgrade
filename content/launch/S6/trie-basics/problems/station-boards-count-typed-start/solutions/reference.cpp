#include <bits/stdc++.h>
using namespace std;

vector<int> countStarts(const vector<string>& names, const vector<string>& typed) {
    vector<array<int, 26>> nxt(1);
    vector<int> through(1, 0);
    for (const string& name : names) {
        int node = 0;
        for (char ch : name) {
            int c = ch - 'a';
            if (nxt[node][c] == 0) {
                nxt[node][c] = nxt.size();
                nxt.push_back({});
                through.push_back(0);
            }
            node = nxt[node][c];
            through[node]++;
        }
    }
    vector<int> counts;
    for (const string& word : typed) {
        int node = 0;
        for (char ch : word) {
            node = nxt[node][ch - 'a'];
            if (node == 0) break;
        }
        counts.push_back(node ? through[node] : 0);  // viz: ask
    }
    return counts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> names(n), typed(q);
    for (auto& s : names) cin >> s;
    for (auto& s : typed) cin >> s;
    for (int x : countStarts(names, typed)) cout << x << '\n';
    return 0;
}
