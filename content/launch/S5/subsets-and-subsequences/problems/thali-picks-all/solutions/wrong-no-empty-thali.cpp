#include <bits/stdc++.h>
using namespace std;

int listThalis(const vector<int>& prices, int i, vector<int>& cur, int total, int budget, string& lines) {
    if (i == (int)prices.size()) {
        // Wrong: "a thali with no dish is not a thali", so the empty pick is never printed
        // and never counted. The statement says it is the first line and it always fits.
        if (cur.empty()) return 0;
        lines += to_string(cur.size());
        for (int x : cur) lines += " " + to_string(x);
        lines += '\n';
        return (total <= budget) ? 1 : 0;
    }
    int skip = listThalis(prices, i + 1, cur, total, budget, lines);
    cur.push_back(prices[i]);
    int take = listThalis(prices, i + 1, cur, total + prices[i], budget, lines);
    cur.pop_back();
    return skip + take;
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
