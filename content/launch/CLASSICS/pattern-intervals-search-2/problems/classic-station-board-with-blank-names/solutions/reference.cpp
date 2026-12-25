#include <bits/stdc++.h>
using namespace std;

vector<int> findStations(const vector<string>& board, const vector<string>& names) {
    int n = board.size();
    vector<int> named(n + 1, n);
    for (int i = n - 1; i >= 0; i--) named[i] = board[i].empty() ? named[i + 1] : i;
    vector<int> answer;
    for (const string& name : names) {
        int low = 0, high = n - 1, where = -1;
        while (low <= high) {
            int mid = (low + high) / 2;
            int line = named[mid];
            if (line > high) {
                high = mid - 1;  // viz: blank
            } else if (board[line] == name) {
                where = line;
                break;
            } else if (board[line] < name) {
                low = line + 1;  // viz: below
            } else {
                high = mid - 1;  // viz: above
            }
        }
        answer.push_back(where);  // viz: done
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> board(n), names(q);
    for (string& word : board) {
        cin >> word;
        if (word == "-") word = "";
    }
    for (string& word : names) cin >> word;
    vector<int> answer = findStations(board, names);
    for (int i = 0; i < q; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
