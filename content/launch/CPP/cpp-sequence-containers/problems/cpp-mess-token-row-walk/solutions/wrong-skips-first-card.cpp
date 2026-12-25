#include <iostream>
#include <vector>
using namespace std;

void readRow(vector<int>::const_iterator first, vector<int>::const_iterator last) {
    if (first == last) {
        cout << "0 none\n";
        return;
    }
    long long total = 0;
    int high = *first;
    for (auto it = first + 1; it != last; ++it) {
        total += *it;
        if (*it > high) high = *it;
    }
    cout << total << ' ' << high << '\n';
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> row(n);
    for (int& x : row) cin >> x;
    while (q--) {
        int l, r;
        cin >> l >> r;
        readRow(row.begin() + (l - 1), row.begin() + r);
    }
    return 0;
}
