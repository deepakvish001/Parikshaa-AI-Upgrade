#include <bits/stdc++.h>
using namespace std;

// Correct but slow: keeps the board in a vector and sorts it again for every query.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    vector<int> board;
    string out;
    for (int i = 0; i < q; i++) {
        int op;
        cin >> op;
        if (op == 1) {
            int x;
            cin >> x;
            board.push_back(x);
        } else if (op == 2) {
            int x;
            cin >> x;
            auto it = find(board.begin(), board.end(), x);
            *it = board.back();
            board.pop_back();
        } else {
            vector<int> s = board;
            sort(s.rbegin(), s.rend());
            long long sum = 0;
            for (int j = 0; j < k && j < (int)s.size(); j++) sum += s[j];
            out += to_string(sum);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
