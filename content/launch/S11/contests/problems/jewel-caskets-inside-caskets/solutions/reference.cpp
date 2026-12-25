#include <bits/stdc++.h>
using namespace std;

bool place(int i, int c, const vector<vector<int>>& holders, vector<vector<int>>& inside, vector<char>& seen) {
    for (int j : holders[i]) {
        if (seen[j]) continue;
        seen[j] = 1;
        if ((int)inside[j].size() < c) {
            inside[j].push_back(i);
            return true;
        }
        for (int k = 0; k < c; k++) {
            if (place(inside[j][k], c, holders, inside, seen)) {
                inside[j][k] = i;
                return true;
            }
        }
    }
    return false;
}

// box[i] holds the three sides of casket i. Return how many caskets stay on the shelf.
int casketsOnShelf(int n, int c, vector<array<int, 3>> box) {
    for (auto& b : box) sort(b.begin(), b.end());
    vector<vector<int>> holders(n), inside(n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (box[i][0] < box[j][0] && box[i][1] < box[j][1] && box[i][2] < box[j][2]) holders[i].push_back(j);
    int shelf = n;  // viz: start
    for (int i = 0; i < n; i++) {
        vector<char> seen(n, 0);
        if (place(i, c, holders, inside, seen)) shelf--;  // viz: put
    }
    return shelf;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<array<int, 3>> box(n);
    for (auto& b : box) cin >> b[0] >> b[1] >> b[2];
    cout << casketsOnShelf(n, c, box) << '\n';
    return 0;
}
