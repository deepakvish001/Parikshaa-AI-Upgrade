#include <bits/stdc++.h>
using namespace std;

// Greedy from the left: the leftmost dark diya can only be fixed by a press that starts at it.
// Presses never need to repeat (two presses on the same block cancel), and their order does not
// matter. The queue holds the starts of the presses that still cover the current diya.
long long fewestFlips(const string& s, int k) {
    int n = s.size();
    deque<int> active;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (!active.empty() && active.front() + k <= i) {
            active.pop_front();  // viz: expire
        }
        bool lit = (s[i] == '1') != (active.size() % 2 == 1);
        if (!lit) {
            if (i + k > n) return -1;
            active.push_back(i);
            presses++;  // viz: press
        }
    }
    return presses;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << fewestFlips(s, k) << "\n";
    return 0;
}
