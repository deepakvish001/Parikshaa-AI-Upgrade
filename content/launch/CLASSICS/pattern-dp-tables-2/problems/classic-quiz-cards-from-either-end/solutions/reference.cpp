#include <bits/stdc++.h>
using namespace std;

// cards is the row from left to right, mult[i] belongs to turn i. Return the largest total.
long long bestScore(const vector<int>& cards, const vector<int>& mult) {
    int n = cards.size(), m = mult.size();
    vector<long long> best(m + 1, 0);
    for (int turn = m - 1; turn >= 0; turn--) {
        long long k = mult[turn];
        for (int left = 0; left <= turn; left++) {
            int right = n - 1 - (turn - left);
            long long a = k * cards[left] + best[left + 1];
            long long b = k * cards[right] + best[left];
            best[left] = a > b ? a : b;  // viz: pick
        }
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> cards(n), mult(m);
    for (int& v : cards) cin >> v;
    for (int& v : mult) cin >> v;
    cout << bestScore(cards, mult) << '\n';
    return 0;
}
