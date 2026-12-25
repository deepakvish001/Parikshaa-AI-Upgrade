#include <bits/stdc++.h>
using namespace std;

vector<pair<string, int>> cleanBill(int n, const vector<string>& names, const vector<int>& qty) {
    map<string, int> where;
    vector<pair<string, int>> bill;
    for (int i = 0; i < n; i++) {
        string key = names[i];
        for (char& ch : key) ch = tolower(ch);
        if (!where.count(key)) {
            where[key] = bill.size();
            bill.push_back({key, 0});
        }
        bill[where[key]].second += qty[i];  // viz: add
    }
    vector<pair<string, int>> rows;
    for (auto& row : bill) {
        if (row.second > 0) rows.push_back(row);
    }
    return rows;
}

int main() {
    int n;
    cin >> n;
    vector<string> names(n);
    vector<int> qty(n);
    for (int i = 0; i < n; i++) cin >> names[i] >> qty[i];
    auto rows = cleanBill(n, names, qty);
    cout << rows.size() << '\n';
    for (auto& [name, total] : rows) cout << name << ' ' << total << '\n';
    return 0;
}
