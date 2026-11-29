#include <bits/stdc++.h>
using namespace std;

// Bug: sorts the balances themselves and loses where each one came from. To get the account
// number back it keeps 1 position per balance in a map, so 2 accounts with the same balance
// both print the same number (the last one seen).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bal(n);
    unordered_map<int, int> where;
    for (int i = 0; i < n; i++) {
        cin >> bal[i];
        where[bal[i]] = i;
    }
    vector<int> sorted = bal;
    sort(sorted.begin(), sorted.end());
    string out;
    for (int v : sorted) out += to_string(where[v] + 1) + ' ';
    out.back() = '\n';
    cout << out;
    return 0;
}
