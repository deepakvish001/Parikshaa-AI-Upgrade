#include <bits/stdc++.h>
using namespace std;

// Return the level of each sapling, 0 for a repeat.
vector<int> plantLevels(int n, const vector<int>& tags) {
    vector<int> left(n, -1), right(n, -1), levels;
    for (int i = 0; i < n; i++) {
        int t = tags[i], level = 1;
        if (i > 0) {
            int node = 0;
            while (true) {
                if (tags[node] == t) {
                    level = 0;
                    break;
                }
                vector<int>& side = t < tags[node] ? left : right;
                level++;
                if (side[node] == -1) {
                    side[node] = i;
                    break;
                }
                node = side[node];
            }
        }
        levels.push_back(level);  // viz: plant
    }
    return levels;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tags(n);
    for (int& t : tags) cin >> t;
    for (int level : plantLevels(n, tags)) cout << level << ' ';
    cout << '\n';
    return 0;
}
