#include <bits/stdc++.h>
using namespace std;

bool possible(int n, const vector<int>& parent, const string& who, const vector<int>& price, int bar) {
    vector<char> win(n + 1, 0), open(n + 1, 0);
    vector<int> need(n + 1, 0), totalNeed(n + 1, 0), least(n + 1, n + 1), lost(n + 1, 0), cost(n + 1, 0);
    int total = 0;
    for (int v = n; v >= 1; v--) {
        if (who[v - 1] == 'M') {
            win[v] = price[v] >= bar;
            need[v] = 1;
            total += win[v];
        } else if (who[v - 1] == 'H') {
            win[v] = lost[v] == 0;
            need[v] = totalNeed[v];
        } else {
            need[v] = least[v];
            win[v] = least[v] <= n;
        }
        if (v == 1) continue;
        int p = parent[v];
        if (win[v]) {
            totalNeed[p] += need[v];
            least[p] = std::min(least[p], need[v]);
        } else {
            lost[p]++;
        }
    }
    if (win[1]) return true;
    open[1] = 1;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        if (!open[p] || win[v] || (who[p - 1] == 'H' && lost[p] > 1)) continue;
        int c = cost[p] + (who[p - 1] == 'H' ? totalNeed[p] : 0);
        open[v] = 1, cost[v] = c;  // viz: reach
        if (who[v - 1] == 'M' && c < total) return true;
    }
    return false;
}

// parent and price are used from index 1; who[i - 1] is the letter of point i.
int bestPrice(int n, const vector<int>& parent, const string& who, const vector<int>& price) {
    vector<int> values;
    for (int v = 1; v <= n; v++)
        if (who[v - 1] == 'M') values.push_back(price[v]);
    sort(values.begin(), values.end());
    int lo = 0, hi = (int)values.size() - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (possible(n, parent, who, price, values[mid]))  // viz: try
            lo = mid;
        else
            hi = mid - 1;
    }
    return values[lo];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), price(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    string who;
    cin >> who;
    for (int i = 1; i <= n; i++) cin >> price[i];
    cout << bestPrice(n, parent, who, price) << '\n';
    return 0;
}
