#include <bits/stdc++.h>
using namespace std;

// Wrong: the four corner directions are added, so a trail may step diagonally from cell to cell.
const int DI[8] = {-1, 1, 0, 0, -1, -1, 1, 1};
const int DJ[8] = {0, 0, -1, 1, -1, 1, -1, 1};

bool traceFrom(vector<string>& grid, const string& word, int k, int i, int j) {
    int rows = grid.size(), cols = grid[0].size();
    // Off the board, a wrong letter, or a cell already on the trail ('#' matches no letter): no trail here.
    if (i < 0 || i >= rows || j < 0 || j >= cols || grid[i][j] != word[k]) return false;
    // Base case: the last letter matched, so the whole word is traced.
    if (k == (int)word.size() - 1) {
        return true;
    }
    char keep = grid[i][j];
    grid[i][j] = '#';
    bool ok = false;
    for (int d = 0; d < 8 && !ok; d++) ok = traceFrom(grid, word, k + 1, i + DI[d], j + DJ[d]);
    // Unchoose: give the cell its letter back, so later starts and later words see the real grid.
    grid[i][j] = keep;
    return ok;
}

bool hasTrail(vector<string>& grid, const string& word, const array<int, 26>& have) {
    // Prune before searching: if the word needs a letter more times than the grid has it, say no at once.
    array<int, 26> need{};
    for (char ch : word) need[ch - 'a']++;
    for (int x = 0; x < 26; x++)
        if (need[x] > have[x]) return false;
    for (int i = 0; i < (int)grid.size(); i++)
        for (int j = 0; j < (int)grid[0].size(); j++)
            if (traceFrom(grid, word, 0, i, j)) return true;
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, q;
    cin >> r >> c >> q;
    vector<string> grid(r);
    array<int, 26> have{};
    for (auto& row : grid) {
        cin >> row;
        for (char ch : row) have[ch - 'a']++;
    }
    string out;
    for (int t = 0; t < q; t++) {
        string w;
        cin >> w;
        out += hasTrail(grid, w, have) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
