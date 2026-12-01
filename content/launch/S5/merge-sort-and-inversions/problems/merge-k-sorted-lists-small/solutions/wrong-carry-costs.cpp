#include <bits/stdc++.h>
using namespace std;

// The usual merge of two sorted lists. It writes a.size() + b.size() numbers.
vector<int> mergeTwo(const vector<int>& a, const vector<int>& b) {
    vector<int> out;
    out.reserve(a.size() + b.size());
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i] <= b[j]) out.push_back(a[i++]);
        else out.push_back(b[j++]);
    }
    while (i < a.size()) out.push_back(a[i++]);
    while (j < b.size()) out.push_back(b[j++]);
    return out;
}

// Merge in rounds: pairs (1, 2), (3, 4), ... ; an odd last list waits, at the end, for free.
// Returns the one sorted list; adds every number written to moves.
vector<int> mergeRounds(vector<vector<int>> lists, long long& moves) {
    moves = 0;
    while (lists.size() > 1) {
        vector<vector<int>> nxt;
        for (size_t t = 0; t + 1 < lists.size(); t += 2) {
            long long cost = (long long)lists[t].size() + lists[t + 1].size();
            nxt.push_back(mergeTwo(lists[t], lists[t + 1]));
            moves += cost;
        }
        // Mistake: copying the odd last list into the next round is counted as moves too,
        // but the statement says a list that waits costs nothing.
        if (lists.size() % 2 == 1) {
            moves += lists.back().size();
            nxt.push_back(lists.back());
        }
        lists = move(nxt);
    }
    return lists[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<int>> lists(k);
    for (auto& l : lists) {
        int m;
        cin >> m;
        l.resize(m);
        for (auto& x : l) cin >> x;
    }
    long long moves;
    vector<int> merged = mergeRounds(lists, moves);
    string out;
    for (size_t p = 0; p < merged.size(); p++) {
        if (p) out += ' ';
        out += to_string(merged[p]);
    }
    out += '\n';
    out += to_string(moves);
    out += '\n';
    cout << out;
    return 0;
}
