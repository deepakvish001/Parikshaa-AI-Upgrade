#include <bits/stdc++.h>
using namespace std;

vector<int> countSmudged(const vector<string>& names, const vector<string>& texts) {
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
    for (const string& text : texts) {
        int total = 0, node = 0;
        bool alive = true;
        for (size_t i = 0; i < text.size() && alive; i++) {
            for (int c = 0; c < 26; c++) {
                int child = nxt[node][c];
                if (child == 0 || c == text[i] - 'a') continue;
                for (size_t j = i + 1; j < text.size() && child != 0; j++) child = nxt[child][text[j] - 'a'];
                if (child != 0) total += through[child];
            }
            node = nxt[node][text[i] - 'a'];
            alive = node != 0;
        }
        if (alive) total += through[node];
        counts.push_back(total);  // viz: ask
    }
    return counts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> names(n), texts(q);
    for (auto& s : names) cin >> s;
    for (auto& s : texts) cin >> s;
    for (int x : countSmudged(names, texts)) cout << x << '\n';
    return 0;
}
