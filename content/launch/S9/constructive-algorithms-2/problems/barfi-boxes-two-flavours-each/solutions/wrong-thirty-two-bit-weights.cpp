#include <bits/stdc++.h>
using namespace std;

struct Box {
    int p;
    long long x;
    int q;
};

// w[i] grams of kind i (1-based). Return n boxes.
vector<Box> packBoxes(int n, long long W, vector<long long> w) {
    for (auto& value : w) value = (int)value;
    vector<int> small, big;
    for (int i = 1; i <= n; i++) (w[i] <= W ? small : big).push_back(i);
    vector<Box> boxes;
    for (int b = 0; b < n; b++) {
        int p, q;
        long long x;
        if (!small.empty()) {
            p = small.back();
            small.pop_back();
            x = w[p];
            q = p;
            if (x < W) {
                q = big.back();
                w[q] -= W - x;  // viz: top
            }
        } else {
            p = q = big.back();
            x = W;
            w[p] -= W;  // viz: full
        }
        if (!big.empty() && w[big.back()] <= W) {
            int last = big.back();
            big.pop_back();
            if (w[last] > 0) small.push_back(last);
        }
        boxes.push_back({p, x, q});  // viz: box
    }
    return boxes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long W;
    cin >> n >> W;
    vector<long long> w(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (const Box& box : packBoxes(n, W, w)) cout << box.p << ' ' << box.x << ' ' << box.q << '\n';
    return 0;
}
