#include <bits/stdc++.h>
using namespace std;

// Slow idea: a std::deque that really reverses itself on every about turn.
// Correct, but R costs O(n): about 9.5 * 10^9 moves when 100000 people meet 95000 about turns.
deque<int> line;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "F" || op == "B") {
            int x;
            cin >> x;
            if (op == "F") line.push_front(x);
            else line.push_back(x);
        } else if (op == "f" || op == "b") {
            if (line.empty()) out += "EMPTY\n";
            else if (op == "f") {
                out += to_string(line.front()) + "\n";
                line.pop_front();
            } else {
                out += to_string(line.back()) + "\n";
                line.pop_back();
            }
        } else if (op == "R") {
            reverse(line.begin(), line.end());
        } else {
            long long i;
            cin >> i;
            if (i > (long long)line.size()) out += "NONE\n";
            else out += to_string(line[i - 1]) + "\n";
        }
    }
    cout << out;
    return 0;
}
