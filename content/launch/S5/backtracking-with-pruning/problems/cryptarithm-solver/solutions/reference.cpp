#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> cols;  // cols[c]: the addend letters (0..25) in column c, counted from the right
vector<int> resultCol;     // resultCol[c]: the result letter in column c
int val[26];               // digit of each letter, -1 while unknown
bool used[10], lead[26];
vector<int> letters;       // the letters of the puzzle in alphabetical order
long long cnt;
string best;

void solveColumn(int col, int k, int colSum, int carry) {
    // Base case: every column is done. The sum is right only if no carry is left over.
    if (col == (int)resultCol.size()) {
        if (carry == 0) {
            cnt++;
            string digits;
            for (int ch : letters) digits += char('0' + val[ch]);
            if (best.empty() || digits < best) best = digits;  // viz: found
        }
        return;
    }
    const vector<int>& cells = cols[col];
    int r = resultCol[col];
    if (k < (int)cells.size()) {
        int ch = cells[k];
        if (val[ch] >= 0) {
            // This letter already has a digit: just add it.
            solveColumn(col, k + 1, colSum + val[ch], carry);
            return;
        }
        // Forced digit: ch is the last unknown letter of this column and the result digit is known.
        bool forced = val[r] >= 0;
        int laterSum = 0;
        for (int q = k + 1; q < (int)cells.size() && forced; q++) {
            if (cells[q] == ch || val[cells[q]] < 0) forced = false;
            else laterSum += val[cells[q]];
        }
        int from = 0, to = 9;
        if (forced) from = to = (((val[r] - colSum - carry - laterSum) % 10) + 10) % 10;
        for (int d = from; d <= to; d++) {
            // Rules first: a digit used by another letter, or a leading zero, is never tried.
            if (used[d] || (d == 0 && lead[ch])) continue;
            used[d] = true;  // choose
            val[ch] = d;
            solveColumn(col, k + 1, colSum + d, carry);
            used[d] = false;  // unchoose
            val[ch] = -1;
        }
        return;
    }
    // All letters of this column are known: the result letter must be (colSum + carry) % 10.
    int total = colSum + carry;
    int d = total % 10;
    if (val[r] >= 0) {
        if (val[r] == d) solveColumn(col + 1, 0, 0, total / 10);  // viz: next
        return;
    }
    if (used[d] || (d == 0 && lead[r])) return;
    used[d] = true;
    val[r] = d;
    solveColumn(col + 1, 0, 0, total / 10);  // viz: next
    used[d] = false;
    val[r] = -1;
}

// Returns the number of solutions; best gets the smallest digit string (letters in alphabetical order).
long long solvePuzzle(const string& puzzle) {
    size_t eq = puzzle.find('=');
    string left = puzzle.substr(0, eq), result = puzzle.substr(eq + 1);
    vector<string> words;
    stringstream ss(left);
    string w;
    while (getline(ss, w, '+')) words.push_back(w);
    cnt = 0;
    best = "";
    size_t longest = 0;
    for (auto& x : words) longest = max(longest, x.size());
    // The result is at least as long as the longest addend, and at most one digit longer.
    if (longest > result.size() || result.size() > longest + 1) return 0;
    letters.clear();
    for (int c = 0; c < 26; c++) {
        val[c] = -1;
        lead[c] = false;
    }
    bool seen[26] = {false};
    for (char ch : puzzle)
        if (ch >= 'A' && ch <= 'Z') seen[ch - 'A'] = true;
    for (int c = 0; c < 26; c++)
        if (seen[c]) letters.push_back(c);
    words.push_back(result);
    for (auto& x : words)
        if (x.size() > 1) lead[x[0] - 'A'] = true;
    words.pop_back();
    int L = result.size();
    cols.assign(L, {});
    resultCol.assign(L, 0);
    for (int c = 0; c < L; c++) {
        for (auto& x : words)
            if (c < (int)x.size()) cols[c].push_back(x[x.size() - 1 - c] - 'A');
        resultCol[c] = result[L - 1 - c] - 'A';
    }
    fill(used, used + 10, false);
    solveColumn(0, 0, 0, 0);
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string puzzle;
        cin >> puzzle;
        long long c = solvePuzzle(puzzle);
        cout << c << "\n";
        if (c > 0) {
            string line = puzzle;
            for (char& ch : line)
                if (ch >= 'A' && ch <= 'Z') {
                    int pos = find(letters.begin(), letters.end(), ch - 'A') - letters.begin();
                    ch = best[pos];
                }
            cout << line << "\n";
        }
    }
    return 0;
}
