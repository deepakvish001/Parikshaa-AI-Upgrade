#include <bits/stdc++.h>
using namespace std;

// entries holds {sign, x}. Return the screen after each entry.
vector<int> topBooks(const vector<pair<char, int>>& entries) {
    unordered_map<int, int> out;
    priority_queue<pair<int, int>> heap;  // copies, minus the book number
    vector<int> screen;
    int best = 0;
    out[0] = 0;
    for (auto& e : entries) {
        int x = e.second;
        out[x] += e.first == '+' ? 1 : -1;
        if (e.first == '+' && (out[x] > out[best] || (out[x] == out[best] && x < best))) best = x;
        screen.push_back(best);
    }
    return screen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<char, int>> entries(q);
    for (auto& e : entries) cin >> e.first >> e.second;
    vector<int> screen = topBooks(entries);
    for (int i = 0; i < q; i++) cout << screen[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
