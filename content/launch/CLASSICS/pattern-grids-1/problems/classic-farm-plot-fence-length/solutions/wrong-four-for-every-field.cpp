#include <bits/stdc++.h>
using namespace std;

// Return the total length of fence around the field squares.
int fenceLength(const vector<vector<int>>& land) {
    int total = 0;
    for (int i = 0; i < (int)land.size(); i++) {
        for (int j = 0; j < (int)land[i].size(); j++) {
            if (land[i][j] == 0) continue;
            total += 4;  // viz: field
            
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols;
    cin >> rows >> cols;
    vector<vector<int>> land(rows, vector<int>(cols));
    for (auto& line : land)
        for (int& v : line) cin >> v;
    cout << fenceLength(land) << '\n';
    return 0;
}
