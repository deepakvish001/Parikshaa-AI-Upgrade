#include <bits/stdc++.h>
using namespace std;

// height[0..n-1] are poles 1..n. asks: (l, r). Return the answers.
vector<int> linksInside(int n, const vector<int>& height, const vector<pair<int, int>>& asks) {
    vector<vector<pair<int, int>>> byRight(n + 1);
    for (int k = 0; k < (int)asks.size(); k++) byRight[asks[k].second].push_back({asks[k].first, k});
    vector<int> tree(n + 1, 0), answer(asks.size()), stack;
    int total = 0;
    for (int r = 1; r <= n; r++) {
        int h = height[r - 1];
        vector<int> partners;
        while (!stack.empty() && height[stack.back() - 1] < h) {
            partners.push_back(stack.back());
            stack.pop_back();
        }
        if (!stack.empty()) {
            partners.push_back(stack.back());
            if (height[stack.back() - 1] == h) stack.pop_back();
        }
        stack.push_back(r);
        for (int i : partners) {
            total++;  // viz: link
            for (; i <= n; i += i & -i) tree[i]++;
        }
        for (auto& ask : byRight[r]) {
            int before = 0;
            for (int j = ask.first - 1; j; j &= j - 1) before += tree[j];
            answer[ask.second] = total - before;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> height(n);
    for (int& h : height) cin >> h;
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (int x : linksInside(n, height, asks)) cout << x << ' ';
    cout << '\n';
    return 0;
}
