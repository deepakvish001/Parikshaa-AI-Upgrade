#include <bits/stdc++.h>
using namespace std;

// Return the largest product of an unbroken stretch of at least one card.
long long bestProduct(const vector<int>& card) {
    long long high = card[0], low = card[0], best = card[0];
    for (size_t i = 1; i < card.size(); i++) {
        long long x = card[i];
        long long a = high * x, b = low * x;
        high = std::max({x, a, b});
        a = high * x;
        low = std::min({x, a, b});
        best = std::max(best, high);  // viz: take
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> card(n);
    for (int& v : card) cin >> v;
    cout << bestProduct(card) << '\n';
    return 0;
}
