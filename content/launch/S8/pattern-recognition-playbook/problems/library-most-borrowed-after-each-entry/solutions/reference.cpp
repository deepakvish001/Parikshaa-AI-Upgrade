#include <bits/stdc++.h>
using namespace std;

// entries holds {sign, x}. Return the screen after each entry.
vector<int> topBooks(const vector<pair<char, int>>& entries) {
    unordered_map<int, int> out;
    priority_queue<pair<int, int>> heap;  // copies, minus the book number
    vector<int> screen;
    for (auto& e : entries) {
        int x = e.second;
        out[x] += e.first == '+' ? 1 : -1;
        heap.push({out[x], -x});  // viz: push
        while (!heap.empty() && (heap.top().first != out[-heap.top().second] || heap.top().first == 0))
            heap.pop();  // viz: stale
        screen.push_back(heap.empty() ? 0 : -heap.top().second);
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
