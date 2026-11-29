#include <bits/stdc++.h>
using namespace std;

// Bug: the key is right, but std::sort is not stable and the comparator looks only at the key,
// so files with the same date can come out in any order, not in input order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> key(n);
    vector<string> line(n);
    for (int i = 0; i < n; i++) {
        string date, code;
        cin >> date >> code;
        line[i] = date + ' ' + code;
        key[i] = stoi(date.substr(6, 4)) * 10000 + stoi(date.substr(3, 2)) * 100 + stoi(date.substr(0, 2));
    }
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return key[i] < key[j]; });
    string out;
    for (int i : order) out += line[i] + '\n';
    cout << out;
    return 0;
}
