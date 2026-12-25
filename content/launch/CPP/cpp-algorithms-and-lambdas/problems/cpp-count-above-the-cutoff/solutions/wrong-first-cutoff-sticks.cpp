#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

auto makeAboveTest(const int& board) {
    static int cutoff = board;
    return [](int mark) { return mark > cutoff; };
}

template <class Test>
int countAbove(const vector<int>& marks, const Test& test) {
    return static_cast<int>(count_if(marks.begin(), marks.end(), test));
}

int main() {
    int n, q, board;
    cin >> n >> q >> board;
    vector<int> marks(n);
    for (int& m : marks) cin >> m;
    vector<decltype(makeAboveTest(board))> checkers;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'M') {
            checkers.push_back(makeAboveTest(board));
        } else if (op == 'B') {
            cin >> board;
        } else {
            int i;
            cin >> i;
            cout << countAbove(marks, checkers[i - 1]) << '\n';
        }
    }
    return 0;
}
