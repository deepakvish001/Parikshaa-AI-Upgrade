#include <bits/stdc++.h>
using namespace std;

static int kid_[27005][26], at_[27005], kids_[27005], rows_, cols_, total_;
static vector<string> board_;
static vector<int> hits_;

static void walk(int i, int j, int parent) {
    char ch = board_[i][j];
    if (ch == '#') return;
    int node = kid_[parent][ch - 'A'];
    if (!node) return;
    if (at_[node] >= 0) {
        hits_.push_back(at_[node]);
        at_[node] = -1;
    }
    board_[i][j] = '#';  // viz: enter
    if (i > 0) walk(i - 1, j, node);
    if (i + 1 < rows_) walk(i + 1, j, node);
    if (j > 0) walk(i, j - 1, node);
    if (j + 1 < cols_) walk(i, j + 1, node);
    board_[i][j] = ch;
    if (at_[node] < 0 && kids_[node] == 0) {
        kid_[parent][ch - 'A'] = 0;
        kids_[parent]--;
    }
}
// Return the codes of words that can be traced in grid, in list order.
vector<string> tracedCodes(const vector<string>& grid, const vector<string>& words) {
    board_ = grid;
    rows_ = grid.size();
    cols_ = grid[0].size();
    total_ = 1;
    memset(at_, -1, sizeof(at_));
    for (int w = 0; w < (int)words.size(); w++) {
        int node = 0;
        for (char ch : words[w]) {
            if (!kid_[node][ch - 'A']) {
                kid_[node][ch - 'A'] = total_++;
                kids_[node]++;
            }
            node = kid_[node][ch - 'A'];
        }
        at_[node] = w;
    }
    for (int i = 0; i < rows_; i++)
        for (int j = 0; j < cols_; j++) walk(i, j, 0);
    sort(hits_.begin(), hits_.end());
    vector<string> out;
    for (int w : hits_) out.push_back(words[w]);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, w;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cin >> w;
    vector<string> words(w);
    for (auto& word : words) cin >> word;
    vector<string> answer = tracedCodes(grid, words);
    cout << answer.size() << '\n';
    for (const string& word : answer) cout << word << '\n';
    return 0;
}
