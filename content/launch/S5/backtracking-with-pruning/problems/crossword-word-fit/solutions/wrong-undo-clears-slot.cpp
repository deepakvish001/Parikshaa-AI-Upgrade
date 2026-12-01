#include <bits/stdc++.h>
using namespace std;

struct Slot {
    int r, c, dr, dc, len;
};

int rows, cols;
vector<string> grid;
vector<string> words;
vector<bool> used;
vector<Slot> slots;

// Every maximal run of '-' of length at least 2, across and down.
void findSlots() {
    const int DIRS[2][2] = {{0, 1}, {1, 0}};
    for (auto& d : DIRS) {
        int dr = d[0], dc = d[1];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] != '-') continue;
                int pr = r - dr, pc = c - dc;
                if (pr >= 0 && pc >= 0 && grid[pr][pc] == '-') continue;  // not the first cell of its run
                int len = 0;
                while (r + dr * len < rows && c + dc * len < cols && grid[r + dr * len][c + dc * len] == '-') len++;
                if (len >= 2) slots.push_back({r, c, dr, dc, len});
            }
    }
}

// Do slots a and b share a cell?
bool crosses(const Slot& a, const Slot& b) {
    for (int i = 0; i < a.len; i++)
        for (int j = 0; j < b.len; j++)
            if (a.r + a.dr * i == b.r + b.dr * j && a.c + a.dc * i == b.c + b.dc * j) return true;
    return false;
}

// Most constrained first: the longest slot, then always the slot that crosses the most slots
// already chosen (ties: the longer one, then the first found). Each crossing fixes a letter.
void orderSlots() {
    vector<Slot> ordered, left = slots;
    while (!left.empty()) {
        int best = -1, bestCross = -1, bestLen = -1;
        for (int idx = 0; idx < (int)left.size(); idx++) {
            int cross = 0;
            for (auto& t : ordered) cross += crosses(left[idx], t);
            if (cross > bestCross || (cross == bestCross && left[idx].len > bestLen)) {
                best = idx;
                bestCross = cross;
                bestLen = left[idx].len;
            }
        }
        ordered.push_back(left[best]);
        left.erase(left.begin() + best);
    }
    slots = ordered;
}

// Every cell of the slot is still empty or already holds the same letter.
bool fits(const string& word, const Slot& s) {
    for (int j = 0; j < s.len; j++) {
        char ch = grid[s.r + s.dr * j][s.c + s.dc * j];
        if (ch != '-' && ch != word[j]) return false;
    }
    return true;
}

// Slots 0..i-1 are filled. Fill slots i, i+1, ... and return true when the whole grid is filled.
bool fillSlot(int i) {
    if (i == (int)slots.size()) return true;
    const Slot s = slots[i];
    for (int w = 0; w < (int)words.size(); w++) {
        const string& word = words[w];
        if (used[w] || (int)word.size() != s.len) continue;
        if (!fits(word, s)) continue;
        vector<pair<int, int>> wrote;
        for (int j = 0; j < s.len; j++) {
            int rr = s.r + s.dr * j, cc = s.c + s.dc * j;
            if (grid[rr][cc] == '-') {
                grid[rr][cc] = word[j];
                wrote.push_back({rr, cc});
            }
        }
        used[w] = true;
        if (fillSlot(i + 1)) return true;
        used[w] = false;
        // BUG: clears every cell of the slot, also the letters that crossing words wrote before.
        for (int j = 0; j < s.len; j++) grid[s.r + s.dr * j][s.c + s.dc * j] = '-';
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> rows >> cols;
    grid.resize(rows);
    for (auto& row : grid) cin >> row;
    int k;
    cin >> k;
    words.resize(k);
    for (auto& w : words) cin >> w;
    used.assign(k, false);
    findSlots();
    orderSlots();
    fillSlot(0);
    string text;
    for (auto& row : grid) {
        text += row;
        text += '\n';
    }
    cout << text;
    return 0;
}
