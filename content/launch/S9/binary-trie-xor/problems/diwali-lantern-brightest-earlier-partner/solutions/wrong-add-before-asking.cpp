#include <bits/stdc++.h>
using namespace std;

// Return a {glow, ways} pair for each lantern.
vector<pair<int, int>> brightestPartners(int n, const vector<int>& code) {
    vector<array<int, 2>> child(30 * n + 2, {0, 0});
    vector<int> through(30 * n + 2, 0);
    int nodes = 1;
    vector<pair<int, int>> answer;
    for (int i = 0; i < n; i++) {
        int value = code[i];
        {
            int at = 1;
            for (int b = 29; b >= 0; b--) {
                int bit = (value >> b) & 1;
                if (!child[at][bit]) child[at][bit] = ++nodes;
                at = child[at][bit];
            }
            through[at]++;
        }
        if (i == 0) {
            answer.push_back({-1, 0});
        } else {
            int node = 1, glow = 0;
            for (int b = 29; b >= 0; b--) {
                int want = ((value >> b) & 1) ^ 1;
                if (child[node][want]) glow |= 1 << b;
                else want ^= 1;
                node = child[node][want];
            }
            answer.push_back({glow, through[node]});  // viz: ask
        }
        int node = 1;
        for (int b = 29; b >= 0; b--) {
            int bit = (value >> b) & 1;
            node = child[node][bit];
        }
        int added = i + 1;  // viz: add
        (void)added;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> code(n);
    for (int& v : code) cin >> v;
    for (auto [glow, ways] : brightestPartners(n, code)) cout << glow << ' ' << ways << '\n';
    return 0;
}
