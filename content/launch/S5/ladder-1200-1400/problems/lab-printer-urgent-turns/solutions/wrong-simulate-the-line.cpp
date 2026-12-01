#include <bits/stdc++.h>
using namespace std;

// Correct but slow: really turns the line. It knows the highest urgency waiting at once (a count
// of every urgency), but low jobs go to the back again and again: about n * n / 2 moves when the
// urgencies grow along the line.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n);
    for (auto& x : u) cin >> x;
    map<int, int> waiting;
    for (int x : u) waiting[x]++;
    deque<int> q;
    for (int i = 0; i < n; i++) q.push_back(i);
    vector<int> turn(n);
    int t = 0;
    while (!q.empty()) {
        int j = q.front();
        q.pop_front();
        if (u[j] < waiting.rbegin()->first) {
            q.push_back(j);
        } else {
            turn[j] = ++t;
            if (--waiting[u[j]] == 0) waiting.erase(u[j]);
        }
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(turn[i]);
    }
    cout << out << "\n";
    return 0;
}
