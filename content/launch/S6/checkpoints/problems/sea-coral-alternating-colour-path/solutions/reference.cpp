#include <bits/stdc++.h>
using namespace std;

// bud i has colour[i - 1]; parent[i] is the parent of bud i.
int longestSwim(int n, const string& colour, const vector<int>& parent) {
    vector<int> down(n + 1, 1);
    int best = 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        if (colour[i - 1] != colour[p - 1]) {
            best = std::max(best, down[p] + down[i]);
            down[p] = std::max(down[p], down[i] + 1);  // viz: join
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string colour;
    cin >> n >> colour;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << longestSwim(n, colour, parent) << '\n';
    return 0;
}
