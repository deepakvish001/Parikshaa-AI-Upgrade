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
    vector<int> one, two, out;
    pushLeft(one, left1, key1.size() > 1 ? 1 : 0);
    pushLeft(two, left2, key2.size() > 1 ? 1 : 0);
    while (!one.empty() || !two.empty()) {
        if (!one.empty() && (two.empty() || key1[one.back()] <= key2[two.back()])) {
            int u = one.back();
            one.pop_back();
            out.push_back(key1[u]);
            pushLeft(one, left1, right1[u]);  // viz: one
        } else {
            int u = two.back();
            two.pop_back();
            out.push_back(key2[u]);
            pushLeft(two, left2, right2[u]);  // viz: two
        }
    }
    return out;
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
    int n;
    cin >> n;
    vector<int> key1(n + 1, 0), left1(n + 1, 0), right1(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> key1[i];
    int m;
    cin >> m;
    vector<int> key2(m + 1, 0), left2(m + 1, 0), right2(m + 1, 0);
    for (int i = 1; i <= m; i++) cin >> key2[i];
    build(key1, left1, right1);
    build(key2, left2, right2);
    vector<int> out = mergedScores(key1, left1, right1, key2, left2, right2);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
