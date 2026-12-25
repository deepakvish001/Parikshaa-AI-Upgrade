#include <bits/stdc++.h>
using namespace std;

pair<int, string> longestLadder(const vector<string>& titles) {
    vector<array<int, 26>> nxt(1);
    vector<int> isEnd(1, 0);
    for (const string& title : titles) {
        int node = 0;
        for (char ch : title) {
            int c = ch - 'a';
            if (nxt[node][c] == 0) {
                nxt[node][c] = nxt.size();
                nxt.push_back({});
                isEnd.push_back(0);
            }
            node = nxt[node][c];
        }
        isEnd[node] = 1;
    }
    int best = 0;
    string last;
    for (const string& title : titles) {
        int node = 0, rungs = 0;
        for (char ch : title) {
            node = nxt[node][ch - 'a'];
            rungs += isEnd[node];
        }
        if (rungs > best || (rungs == best && title < last)) {  // viz: check
            best = rungs;
            last = title;
        }
    }
    return {best, last};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> titles(n);
    for (auto& s : titles) cin >> s;
    auto [best, last] = longestLadder(titles);
    cout << best << ' ' << last << '\n';
    return 0;
}
