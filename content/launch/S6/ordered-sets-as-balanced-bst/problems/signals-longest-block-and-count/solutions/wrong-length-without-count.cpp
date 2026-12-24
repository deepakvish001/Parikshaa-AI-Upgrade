#include <bits/stdc++.h>
using namespace std;

// changes holds {word, x}. Return {longest, how many} after each change.
vector<pair<int, int>> longestBlocks(int len, const vector<pair<string, int>>& changes) {
    set<int> posts = {0, len};
    map<int, int> count = {{len, 1}};
    auto change = [&](int size, int step) {
        if ((count[size] += step) == 0) count.erase(size);
    };
    vector<pair<int, int>> answers;
    for (const auto& [op, x] : changes) {
        if (op == "add") {
            auto right = posts.lower_bound(x);  // viz: find
            int r = *right, l = *prev(right);
            change(r - l, -1);
            change(x - l, 1);
            change(r - x, 1);
            posts.insert(x);
        } else {
            auto at = posts.find(x);
            int l = *prev(at), r = *next(at);
            change(x - l, -1);
            change(r - x, -1);
            change(r - l, 1);
            posts.erase(at);
        }
        answers.push_back({count.rbegin()->first, 1});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int len, q;
    cin >> len >> q;
    vector<pair<string, int>> changes(q);
    for (auto& [op, x] : changes) cin >> op >> x;
    for (const auto& [longest, howMany] : longestBlocks(len, changes)) cout << longest << ' ' << howMany << '\n';
    return 0;
}
