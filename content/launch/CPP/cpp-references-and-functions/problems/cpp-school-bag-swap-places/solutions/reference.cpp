#include <iostream>
#include <vector>
using namespace std;

bool settleBags(int& front, int& back) {
    if (front <= back) return false;
    int spare = front;
    front = back;
    back = spare;
    return true;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> row(n);
    for (int& w : row) cin >> w;
    int swaps = 0;
    while (q--) {
        int i, j;
        cin >> i >> j;
        if (settleBags(row[i - 1], row[j - 1])) swaps++;
    }
    cout << swaps << '\n';
    for (int k = 0; k < n; k++) cout << row[k] << (k + 1 < n ? ' ' : '\n');
    return 0;
}
