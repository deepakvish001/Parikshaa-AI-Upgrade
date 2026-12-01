#include <bits/stdc++.h>
using namespace std;

// Bug: an off-by-one in the queue. A press that started at p is dropped only when p + k < i, so it
// is still counted at diya p + k, one diya after its block has ended.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    deque<int> active;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (!active.empty() && active.front() + k < i) active.pop_front();
        bool lit = (s[i] == '1') != (active.size() % 2 == 1);
        if (!lit) {
            if (i + k > n) {
                cout << -1 << "\n";
                return 0;
            }
            active.push_back(i);
            presses++;
        }
    }
    cout << presses << "\n";
    return 0;
}
