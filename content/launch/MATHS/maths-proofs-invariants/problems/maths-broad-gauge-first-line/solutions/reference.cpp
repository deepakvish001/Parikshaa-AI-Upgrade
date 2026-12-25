#include <bits/stdc++.h>
using namespace std;

// rows[i - 2][j - 1] is the gauge between stations j < i. Return the order.
vector<int> tourOrder(int n, const vector<string>& rows) {
    auto gauge = [&](int a, int b) { return rows[(a > b ? a : b) - 2][(a < b ? a : b) - 1]; };
    vector<int> line = {1};
    int turn = 0;
    for (int v = 2; v <= n; v++) {
        int s = line[turn];
        if (gauge(s, v) == 'B') {  // viz: add
            line.insert(line.begin() + turn + 1, v);
            turn++;
            if (turn + 1 < (int)line.size() && gauge(v, line[turn + 1]) == 'B') turn++;
        } else {
            line.insert(line.begin() + turn, v);
            if (turn > 0 && gauge(line[turn - 1], v) == 'M') turn--;
        }
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> rows(n - 1);
    for (auto& r : rows) cin >> r;
    vector<int> order = tourOrder(n, rows);
    for (int i = 0; i < (int)order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
