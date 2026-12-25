#include <bits/stdc++.h>
#pragma GCC optimize("O3")
#pragma GCC target("avx2")
using namespace std;

// Return the cards of all rooms after k Sundays.
vector<int> cardsAfter(const vector<int>& cards, const vector<int>& closed, long long k) {
    vector<int> rooms;
    for (int i = 0; i < (int)cards.size(); i++)
        if (closed[i] == 0) rooms.push_back(i);
    vector<int> result = cards;
    int m = rooms.size();
    if (m == 0) return result;
    vector<int> turn;
    for (int i : rooms) turn.push_back(cards[i]);
    for (long long week = k % m; week > 0; week--) {
        int last = turn[m - 1];
        memmove(turn.data() + 1, turn.data(), (m - 1) * sizeof(int));
        turn[0] = last;
    }
    for (int i = 0; i < m; i++) result[rooms[i]] = turn[i];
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
