#include <bits/stdc++.h>
using namespace std;

int biggestSquare(const vector<string>& cloth) {
    int m = cloth[0].size();
    vector<int> side(m + 1, 0);
    int best = 0;
    for (const string& row : cloth) {
        int corner = 0;
        for (int c = 1; c <= m; c++) {
            int above = side[c];
            if (row[c - 1] == '.') {
                side[c] = 1 + std::min({above, side[c - 1], corner});  // viz: grow
                best = std::max(best, side[c]);
            } else {
                side[c] = 0;
            }
            corner = above;
        }
    }
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> cloth(n);
    for (auto& row : cloth) cin >> row;
    cout << biggestSquare(cloth) << '\n';
    return 0;
}
