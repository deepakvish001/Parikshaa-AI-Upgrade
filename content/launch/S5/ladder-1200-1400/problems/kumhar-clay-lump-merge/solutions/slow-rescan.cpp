#include <bits/stdc++.h>
using namespace std;

// Correct but slow: does what the statement says, literally. After every kneading it scans the row
// again from the left for the leftmost equal pair, and it erases from the middle of a vector. With
// a long row that has no equal pair at the front and many equal lumps at the back, every kneading
// costs a full scan: about 100000 * 100000 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> row(n);
    for (auto& v : row) cin >> v;
    while (true) {
        bool found = false;
        for (size_t i = 0; i + 1 < row.size(); i++) {
            if (row[i] == row[i + 1]) {
                row[i] *= 2;
                row.erase(row.begin() + i + 1);
                found = true;
                break;
            }
        }
        if (!found) break;
    }
    cout << row.size() << "\n";
    for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
    cout << "\n";
    return 0;
}
