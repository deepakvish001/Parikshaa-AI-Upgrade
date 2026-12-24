#include <bits/stdc++.h>
using namespace std;

long long countWarnings(int n, const vector<int>& parent, const string& letter, const vector<string>& words) {
    vector<array<int, 26>> children(1);
    children[0].fill(0);
    vector<char> ends(1, 0);
    for (const string& word : words) {
        int node = 0;
        for (int i = (int)word.size() - 1; i >= 0; i--) {
            int ch = word[i] - 'a';
            if (!children[node][ch]) {
                children[node][ch] = ends.size();
                children.push_back({});
                ends.push_back(0);
            }
            node = children[node][ch];
        }
        ends[node] = 1;
    }
    long long total = 0;
    for (int hut = 2; hut <= n; hut++) {
        int node = 0, at = hut;
        while (at > 1 && children[node][letter[at] - 'a']) {
            node = children[node][letter[at] - 'a'];
            total += ends[node];  // viz: climb
            if (ends[node]) break;
            at = parent[at];
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0);
    string letter = "  ";
    if (n > 1) {
        for (int i = 2; i <= n; i++) cin >> parent[i];
        string trail;
        cin >> trail;
        letter += trail;
    }
    vector<string> words(m);
    for (auto& w : words) cin >> w;
    cout << countWarnings(n, parent, letter, words) << '\n';
    return 0;
}
