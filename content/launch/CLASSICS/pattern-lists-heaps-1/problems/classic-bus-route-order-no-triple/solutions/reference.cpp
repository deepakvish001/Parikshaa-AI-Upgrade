#include <bits/stdc++.h>
using namespace std;

// Return a longest string with at most a 'a', b 'b', c 'c' and no three equal letters in a row.
string longestBoard(int a, int b, int c) {
    int left[3] = {a, b, c};
    string board;
    while (true) {
        int pick = -1;
        for (int i = 0; i < 3; i++) {
            size_t m = board.size();
            bool blocked = m >= 2 && board[m - 1] == 'a' + i && board[m - 2] == 'a' + i;
            if (left[i] > 0 && !blocked && (pick < 0 || left[i] > left[pick])) pick = i;
        }
        if (pick < 0) break;
        board.push_back(static_cast<char>('a' + pick));  // viz: add
        left[pick]--;
    }
    return board;
}

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    cout << longestBoard(a, b, c) << '\n';
    return 0;
}
