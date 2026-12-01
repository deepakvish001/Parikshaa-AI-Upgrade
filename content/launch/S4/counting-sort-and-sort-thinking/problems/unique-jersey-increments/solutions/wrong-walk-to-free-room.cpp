#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: each student walks up 1 room at a time until a free room, checked in a
// hash set. When many students ask for the same room this is 0 + 1 + ... + (n - 1) steps, about
// 2 * 10^10 for 2 * 10^5 students.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_set<long long> taken;
    taken.reserve(2 * n + 1);
    long long moves = 0;
    for (int i = 0; i < n; i++) {
        long long room;
        cin >> room;
        while (taken.count(room)) {
            room++;
            moves++;
        }
        taken.insert(room);
    }
    cout << moves << '\n';
    return 0;
}
