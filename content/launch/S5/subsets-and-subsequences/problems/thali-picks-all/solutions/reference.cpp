#include <bits/stdc++.h>
using namespace std;

int listThalis(const vector<int>& prices, int i, vector<int>& cur, int total, int budget, string& lines) {
    // Base case: every dish is decided, so cur is one finished thali.
    if (i == (int)prices.size()) {
        lines += to_string(cur.size());
        for (int x : cur) lines += " " + to_string(x);
        lines += '\n';
        int fits = (total <= budget) ? 1 : 0;  // viz: leaf
        return fits;
    }
    // Leap of faith: each call lists every thali of dishes i + 1 .. n - 1 after cur, in order.
    // 1. Skip dish i first.
    int skip = listThalis(prices, i + 1, cur, total, budget, lines);
    // 2. Then take dish i. cur is passed by reference (&): one vector for the whole search.
    cur.push_back(prices[i]);  // viz: take
    int take = listThalis(prices, i + 1, cur, total + prices[i], budget, lines);
    // Backtrack: undo the take, so the caller gets cur back as it gave it.
    cur.pop_back();
    int both = skip + take;  // viz: back
    return both;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, budget;
    cin >> n >> budget;
    vector<int> prices(n);
    for (int& p : prices) cin >> p;
    vector<int> cur;
    string lines;
    int count = listThalis(prices, 0, cur, 0, budget, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
