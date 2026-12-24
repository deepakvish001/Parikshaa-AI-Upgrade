#include <bits/stdc++.h>
using namespace std;

vector<int> tagLengths(const vector<string>& names) {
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
    vector<int> lengths;
    for (const string& name : names) {
        int node = 0, depth = 0;
        for (char ch : name) {
            node = nxt[node][ch - 'a'];
            depth++;
            if (through[node] == 1) break;
        }
        lengths.push_back(depth);  // viz: tag
    }
    return lengths;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto& s : names) cin >> s;
    vector<int> lengths = tagLengths(names);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << lengths[i];
    cout << '\n';
    return 0;
}
