#include <bits/stdc++.h>
using namespace std;

void place(const vector<string>& sorted, int size, vector<string>& rows, vector<vector<string>>& found) {
    int k = rows.size();
    if (k == size) {
        found.push_back(rows);
        return;
    }
    string begin;
    for (const string& row : rows) begin += row[k];
    for (auto it = lower_bound(sorted.begin(), sorted.end(), begin); it != sorted.end() && it->compare(0, k, begin) == 0; ++it) {
        rows.push_back(*it);
        place(sorted, size, rows, found);  // viz: put
        rows.pop_back();
    }
}

// Return every letter square as a list of rows, in dictionary order.
vector<vector<string>> wordSquares(vector<string> words) {
    sort(words.begin(), words.end());
    vector<vector<string>> found;
    vector<string> rows;
    place(words, words[0].size(), rows, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, size;
    cin >> n >> size;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    auto squares = wordSquares(words);
    cout << squares.size() << '\n';
    for (const auto& rows : squares) {
        for (size_t i = 0; i < rows.size(); i++) cout << (i ? " " : "") << rows[i];
        cout << '\n';
    }
    return 0;
}
