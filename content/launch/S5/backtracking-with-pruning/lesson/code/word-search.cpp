#include <bits/stdc++.h>
using namespace std;

int R, C;
int calls = 0;
const int DR[4] = {-1, 1, 0, 0};
const int DC[4] = {0, 0, -1, 1};

// Can word[k..] be read starting at cell (r, c)? The grid is passed by reference.
bool found(vector<string>& g, const string& word, int k, int r, int c) {
    calls++;
    if (r < 0 || r >= R || c < 0 || c >= C) return false;   // off the board
    if (g[r][c] != word[k]) return false;                    // wrong letter (or '#': already used)
    if (k == (int)word.size() - 1) return true;              // last letter matched
    char keep = g[r][c];
    g[r][c] = '#';                                           // choose: mark as visited
    bool ok = false;
    for (int d = 0; d < 4 && !ok; d++)
        ok = found(g, word, k + 1, r + DR[d], c + DC[d]);    // explore
    g[r][c] = keep;                                          // unchoose: unmark
    return ok;
}

bool exists(vector<string>& g, const string& word) {
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            if (found(g, word, 0, r, c)) return true;
    return false;
}

int main() {
    vector<string> g = {"CATS", "ROTE", "ANDS"};
    R = g.size();
    C = g[0].size();
    for (string w : {"CAT", "TOTE", "CRAN", "SEES", "COAT", "NOTE"}) {
        calls = 0;
        bool ok = exists(g, w);
        cout << w << ": " << (ok ? "yes" : "no") << " (" << calls << " calls)\n";
    }
    cout << "grid after the search: " << g[0] << " " << g[1] << " " << g[2] << "\n";
    return 0;
}
