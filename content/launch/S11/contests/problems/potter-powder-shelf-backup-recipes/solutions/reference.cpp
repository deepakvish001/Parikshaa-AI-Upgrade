#include <bits/stdc++.h>
using namespace std;

// Return the number of safe non-empty shelves.
int countShelves(int m, const vector<int>& cards) {
    int size = 1 << m;
    vector<int> once(size, 0), twice(size, 0);
    for (int card : cards) {
        twice[card] |= once[card];
        once[card] = card;  // viz: card
    }
    for (int bit = 0; bit < m; bit++) {
        int step = 1 << bit;  // viz: bit
        for (int s = 0; s < size; s++) {
            if (!(s & step)) continue;
            int t = s ^ step;
            twice[s] |= twice[t] | (once[s] & once[t]);
            once[s] |= once[t];
        }
    }
    int total = 0;
    for (int s = 1; s < size; s++) total += twice[s] == s;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> cards(n);
    for (int& c : cards) cin >> c;
    cout << countShelves(m, cards) << '\n';
    return 0;
}
