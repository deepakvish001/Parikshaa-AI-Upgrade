#include <bits/stdc++.h>
using namespace std;

static void pushLeft(vector<int>& path, const vector<int>& left, int u) {
    while (u) {
        path.push_back(u);
        u = left[u];
    }
}

// Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
vector<int> mergedScores(const vector<int>& key1, const vector<int>& left1, const vector<int>& right1,
                         const vector<int>& key2, const vector<int>& left2, const vector<int>& right2) {
    // TODO: your code here
    return {};
}

static void build(const vector<int>& key, vector<int>& left, vector<int>& right) {
    vector<int> path;
    for (int i = 1; i < (int)key.size(); i++) {
        if (!path.empty()) {
            if (key[i] < key[path.back()]) {
                left[path.back()] = i;
            } else {
                int above = path.back();
                path.pop_back();
                while (!path.empty() && key[path.back()] < key[i]) {
                    above = path.back();
                    path.pop_back();
                }
                right[above] = i;
            }
        }
        path.push_back(i);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
