#include <iostream>
#include <vector>
using namespace std;

void readRow(vector<int>::const_iterator first, vector<int>::const_iterator last) {
    // TODO: walk from first up to last and print one line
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
