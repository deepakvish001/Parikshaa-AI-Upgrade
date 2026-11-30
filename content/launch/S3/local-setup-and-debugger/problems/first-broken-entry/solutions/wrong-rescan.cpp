#include <bits/stdc++.h>
using namespace std;

// Keeps only the list of accepted entries and, for every check, scans that whole list to find
// out whether an account is open and what its balance is. Correct, but O(n^2): with 10^5 entries
// that is about 5 * 10^9 steps.
struct Entry {
    char op;
    int x, y;
    long long v;
};
vector<Entry> acc;

bool isOpen(int a) {
    for (auto &e : acc)
        if (e.op == 'O' && e.x == a) return true;
    return false;
}

long long balance(int a) {
    long long b = 0;
    for (auto &e : acc) {
        if (e.op == 'D' && e.x == a) b += e.v;
        else if (e.op == 'W' && e.x == a) b -= e.v;
        else if (e.op == 'T') {
            if (e.x == a) b -= e.v;
            if (e.y == a) b += e.v;
        }
    }
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int first = 0;
    for (int i = 1; i <= n; i++) {
        Entry e{0, 0, 0, 0};
        cin >> e.op >> e.x;
        if (e.op == 'T') cin >> e.y >> e.v;
        else if (e.op != 'O') cin >> e.v;
        bool ok;
        if (e.op == 'O') ok = !isOpen(e.x);
        else if (e.op == 'D') ok = isOpen(e.x);
        else if (e.op == 'W') ok = isOpen(e.x) && balance(e.x) >= e.v;
        else ok = isOpen(e.x) && isOpen(e.y) && e.x != e.y && balance(e.x) >= e.v;
        if (ok) acc.push_back(e);
        else if (first == 0) first = i;
    }
    vector<int> ids;
    for (auto &e : acc)
        if (e.op == 'O') ids.push_back(e.x);
    sort(ids.begin(), ids.end());
    string out = first == 0 ? "ALL OK\n" : "BROKEN " + to_string(first) + "\n";
    out += to_string(ids.size()) + "\n";
    for (int a : ids) out += to_string(a) + " " + to_string(balance(a)) + "\n";
    cout << out;
    return 0;
}
