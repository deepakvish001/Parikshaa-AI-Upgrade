#include <bits/stdc++.h>
using namespace std;

void build(int n, int d, int opened, int closed, string& path, vector<string>& records) {
    if (closed == n) {
        records.push_back(path);  // viz: save
        return;
    }
    if (opened < n && opened - closed < d) {
        path.push_back('(');  // viz: open
        build(n, d, opened + 1, closed, path, records);
        path.pop_back();
    }
    if (closed < opened) {
        path.push_back(')');
        build(n, d, opened, closed + 1, path, records);
        path.pop_back();
    }
}

// Return all balanced strings of n pairs with depth at most d, in dictionary order.
vector<string> bracketOrders(int n, int d) {
    vector<string> records;
    string path;
    build(n, d, 0, 0, path, records);
    return records;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    for (const string& record : bracketOrders(n, d)) cout << record << '\n';
    return 0;
}
