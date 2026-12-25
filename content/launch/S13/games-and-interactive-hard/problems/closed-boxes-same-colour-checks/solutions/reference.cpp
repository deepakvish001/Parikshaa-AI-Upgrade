#include <bits/stdc++.h>
using namespace std;

string hidden_;
int limit_ = 0, asked_ = 0;

bool ask(int i, int j) {
    if (++asked_ > limit_) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    return hidden_[i - 1] == hidden_[j - 1];
}

// Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
int majorityBox(int n, int q) {
    vector<pair<int, int>> piles;  // {one box of the pile, size}, sizes go down
    for (int box = 1; box <= n; box++) {
        int first = box, size = 1;  // viz: take
        while (!piles.empty() && piles.back().second == size) {
            int other = piles.back().first;
            piles.pop_back();
            if (!ask(other, first)) {
                size = 0;
                break;
            }
            size *= 2;
        }
        if (size > 0) piles.push_back({first, size});
    }
    return piles.empty() ? 0 : piles[0].first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> limit_ >> hidden_;
    cout << majorityBox(n, limit_) << '\n';
    return 0;
}
