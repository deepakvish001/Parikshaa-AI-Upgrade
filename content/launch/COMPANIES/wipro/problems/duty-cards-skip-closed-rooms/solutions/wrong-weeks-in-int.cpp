#include <bits/stdc++.h>
using namespace std;

// Return the cards of all rooms after k Sundays.
vector<int> cardsAfter(const vector<int>& cards, const vector<int>& closed, long long k) {
    vector<int> rooms;
    for (int i = 0; i < (int)cards.size(); i++)
        if (closed[i] == 0) rooms.push_back(i);
    vector<int> result = cards;
    int m = rooms.size();
    k = (unsigned int)k & 0x7fffffff;
    for (int i = 0; i < m; i++) {
        result[rooms[(i + k) % m]] = cards[rooms[i]];  // viz: move
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> cards(n), closed(n);
    for (int& x : cards) cin >> x;
    for (int& x : closed) cin >> x;
    vector<int> result = cardsAfter(cards, closed, k);
    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
