#include <bits/stdc++.h>
using namespace std;

// tag[i] is the tag of locker i. Return the fewest moves from 0 to n - 1.
int fewestHops(int n, const vector<int>& tag) {
    unordered_map<int, vector<int>> groups;
    for (int i = 0; i < n; i++) groups[tag[i]].push_back(i);
    vector<int> moves(n, -1), order = {0};
    moves[0] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int i = order[head];
        vector<int> near;
        near.swap(groups[tag[i]]);
        near.push_back(i - 1);
        near.push_back(i + 1);
        for (int j : near) {
            if (j >= 0 && j < n && moves[j] == -1) {
                moves[j] = moves[i] + 1;  // viz: reach
                order.push_back(j);
            }
        }
    }
    return moves[n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tag(n);
    for (int& value : tag) cin >> value;
    cout << fewestHops(n, tag) << '\n';
    return 0;
}
