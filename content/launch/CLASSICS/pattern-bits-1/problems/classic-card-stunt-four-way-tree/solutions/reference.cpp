#include <bits/stdc++.h>
using namespace std;

// rows holds strings of 0 and 1. Return the lines of the tree, root level first.
vector<string> fourWay(const vector<string>& rows) {
    vector<vector<string>> layers{rows};
    int side = rows.size();
    while (side > 1) {
        side /= 2;
        const vector<string>& below = layers.back();
        vector<string> above(side, string(side, '*'));
        for (int i = 0; i < side; i++)
            for (int j = 0; j < side; j++) {
                char a = below[2 * i][2 * j];
                if (a == below[2 * i][2 * j + 1] && a == below[2 * i + 1][2 * j] && a == below[2 * i + 1][2 * j + 1])
                    above[i][j] = a;
            }
        layers.push_back(above);
    }
    vector<string> lines;
    vector<pair<int, int>> nodes{{0, 0}};
    int depth = layers.size() - 1;
    while (!nodes.empty()) {
        string line;
        vector<pair<int, int>> later;
        for (auto [i, j] : nodes) {
            char v = layers[depth][i][j];
            line += v;  // viz: node
            if (v == '*') {
                later.push_back({2 * i, 2 * j});
                later.push_back({2 * i, 2 * j + 1});
                later.push_back({2 * i + 1, 2 * j});
                later.push_back({2 * i + 1, 2 * j + 1});
            }
        }
        lines.push_back(line);
        nodes = later;
        depth--;
    }
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> rows(n);
    for (auto& r : rows) cin >> r;
    for (const string& line : fourWay(rows)) cout << line << '\n';
    return 0;
}
