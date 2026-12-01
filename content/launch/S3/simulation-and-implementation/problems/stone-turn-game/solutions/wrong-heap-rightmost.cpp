#include <bits/stdc++.h>
using namespace std;

// Bug: a max-heap of (marbles, index) breaks ties by the LARGER index, so on equal piles
// it takes the rightmost one. The statement says leftmost. With 1 6 1 3 (sample 2) the
// piles of 1 are emptied from the right: it prints ABAB instead of BABA.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    priority_queue<pair<long long, int>> pq;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pq.push({x, i});
    }
    string letters(n, '?');
    long long turn = 0;
    while (!pq.empty()) {
        auto [x, i] = pq.top();
        pq.pop();
        turn++;
        x -= (x + 1) / 2;
        if (x > 0) pq.push({x, i});
        else letters[i] = (turn % 2 == 1) ? 'A' : 'B';
    }
    cout << turn << "\n" << letters << "\n";
    return 0;
}
