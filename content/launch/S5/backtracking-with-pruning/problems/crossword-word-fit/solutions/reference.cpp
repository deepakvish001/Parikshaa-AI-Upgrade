#include <bits/stdc++.h>
using namespace std;

vector<string> grid;                  // '+' wall, '-' empty slot cell, or a letter already written
vector<vector<pair<int, int>>> slots; // each slot is the list of its cells, in reading order
vector<string> words;
vector<bool> used;                    // used[i] is true when words[i] is already in some slot

// A slot is a maximal run of non-wall cells, across or down, of length at least 2.
void findSlots(int rows, int cols) {
    slots.clear();
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols;) {
            if (grid[r][c] == '+') { c++; continue; }
            int start = c;
            while (c < cols && grid[r][c] != '+') c++;
            if (c - start >= 2) {
                vector<pair<int, int>> s;
                for (int x = start; x < c; x++) s.push_back({r, x});
                slots.push_back(s);
            }
        }
    for (int c = 0; c < cols; c++)
        for (int r = 0; r < rows;) {
            if (grid[r][c] == '+') { r++; continue; }
            int start = r;
            while (r < rows && grid[r][c] != '+') r++;
            if (r - start >= 2) {
                vector<pair<int, int>> s;
                for (int y = start; y < r; y++) s.push_back({y, c});
                slots.push_back(s);
            }
        }
}

// Slots 0 .. k - 1 hold a word each. Put unused words into slots k, k + 1, ...
// Return true when every slot is filled (the grid is then left filled in).
bool fillSlots(int k) {
    if (k == (int)slots.size()) return true;  // viz: done
    const auto& cells = slots[k];
    for (int i = 0; i < (int)words.size(); i++) {
        const string& word = words[i];
        if (used[i] || word.size() != cells.size()) continue;
        // The word fits if every cell is empty or already holds the same letter.
        bool fits = true;
        for (int j = 0; j < (int)cells.size() && fits; j++) {
            char ch = grid[cells[j].first][cells[j].second];
            if (ch != '-' && ch != word[j]) fits = false;
        }
        if (!fits) continue;
        // Choose: write the letters into the empty cells only, and remember which ones.
        vector<pair<int, int>> wrote;
        for (int j = 0; j < (int)cells.size(); j++) {
            auto [r, c] = cells[j];
            if (grid[r][c] == '-') {
                grid[r][c] = word[j];
                wrote.push_back({r, c});
            }
        }
        used[i] = true;  // viz: place
        if (fillSlots(k + 1)) return true;
        // Unchoose: clear only the cells this word wrote; crossing letters stay.
        used[i] = false;
        for (auto [r, c] : wrote) grid[r][c] = '-';
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int rows, cols, k;
        cin >> rows >> cols >> k;
        grid.assign(rows, "");
        for (auto& s : grid) cin >> s;
        words.assign(k, "");
        for (auto& w : words) cin >> w;
        used.assign(k, false);
        findSlots(rows, cols);
        fillSlots(0);
        for (auto& s : grid) {
            out += s;
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
